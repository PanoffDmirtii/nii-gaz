import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { TableDataQueryDto } from './dto/table-data-query.dto';
import * as XLSX from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';
import { ILike, Repository } from 'typeorm';
import { TableData } from './table-data.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { TableDataType } from './types';

@Injectable()
export class TableDataService {
  readonly logger = new Logger(TableDataService.name);

  constructor(
    @InjectRepository(TableData)
    private tableDataRepository: Repository<TableData>,
  ) {}

  get(query: TableDataQueryDto): Promise<[TableDataType[], number]> {
    const { page, limit } = query;

    const skip = (page - 1) * limit;

    return this.tableDataRepository.findAndCount({
      take: limit,
      skip,
    });
  }

  async getChartBy(point: string): Promise<[Date, number, number][]> {
    try {
      const data = await this.tableDataRepository.find({
        select: ['average', 'max', 'date'],
        where: {
          name: ILike(point),
        },
        order: {
          date: 'DESC',
        },
      });

      const result: [Date, number, number][] = [];

      for (let i = 0; i < data.length; i++) {
        const item = data[i];
        result.push([item.date, item.average, item.max]);
      }

      return result;
    } catch (error) {
      this.logger.error('GET_CHART_BY.ERROR', error);

      throw new BadRequestException();
    }
  }

  async clearData(): Promise<void> {
    try {
      return this.tableDataRepository.clear();
    } catch (error) {
      this.logger.error('CLEAR_TABLE_DATA.ERROR', error);
    }
  }

  async saveFile(file: Express.Multer.File): Promise<void> {
    try {
      const filePath = path.join(process.cwd(), file.path);
      const fileBuffer = fs.readFileSync(filePath);

      const workbook = XLSX.read(fileBuffer, {
        cellDates: true,
        dateNF: 'yyyy-mm-dd',
      });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      const rawData: Array<any> = XLSX.utils.sheet_to_json(worksheet, {
        range: 2,
        header: 1,
        defval: null,
      });

      const data: Array<any> = rawData.slice(1).map((item) => {
        const parseDistance = Number(item[2]);

        const distance = Number.isNaN(parseDistance) ? null : parseDistance;

        return {
          name: item[0],
          point: item[1],
          distance,
          date: item[3],
          level: item[4],
          average: item[5],
          max: item[6],
        };
      });

      await this.tableDataRepository.save(data);

      return;
    } catch (error) {
      this.logger.error('SAVE_FILE.ERROR', error);
      throw new InternalServerErrorException();
    }
  }
}
