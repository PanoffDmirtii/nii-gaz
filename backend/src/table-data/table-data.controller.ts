import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { TableDataQueryDto } from './dto/table-data-query.dto';
import { TableDataService } from './table-data.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOkResponse, ApiQuery } from '@nestjs/swagger';

@Controller('table-data')
export class TableDataController {
  constructor(private tableDataService: TableDataService) {}

  @Get('/')
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description:
      'Возвращает список данных, где первый элемент - это массив данных, а второй - это кол-во данных.',
  })
  getData(@Query() query: TableDataQueryDto) {
    return this.tableDataService.get(query);
  }

  @Get('/chart')
  @ApiQuery({ name: 'point', example: 'газовск' })
  @ApiOkResponse({
    description:
      'Возвращает список данных, где каждый элемент - это массив, состоящий из даты, фактической загрузки и максимальной возможной загрузки',
    example: [
      ['2021-12-31', '6.63', '14.31'],
      ['2022-01-31', '8.8', '36.07'],
    ],
  })
  @HttpCode(HttpStatus.OK)
  getChart(@Query() { point }) {
    return this.tableDataService.getChartBy(point);
  }

  @Get('/clear')
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    description: 'Очищает таблицу данных. Для тестов',
  })
  clearTableData() {
    return this.tableDataService.clearData();
  }

  @Post('upload/excel')
  @HttpCode(HttpStatus.CREATED)
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Загрузка Excel-файла (только .xlsx)',
    schema: {
      type: 'object',
      required: ['file'],
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: 'файлы с расширением .xlsx',
          pattern: '.*\\.xlsx$',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('file'))
  @HttpCode(HttpStatus.OK)
  uploadExcel(@UploadedFile() file: Express.Multer.File) {
    return this.tableDataService.saveFile(file);
  }
}
