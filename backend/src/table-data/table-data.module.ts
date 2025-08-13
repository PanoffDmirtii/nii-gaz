import { Module } from '@nestjs/common';
import { TableDataController } from './table-data.controller';
import { TableDataService } from './table-data.service';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { TableData } from './table-data.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([TableData]),
    MulterModule.register({
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const filename = `${Date.now()}-${file.originalname}`;
          cb(null, filename);
        },
      }),
    }),
  ],
  controllers: [TableDataController],
  providers: [TableDataService],
})
export class TableDataModule {}
