import { Table, Column, Model, DataType } from 'sequelize-typescript';
import { TABLE_NAMES } from 'src/database/constant';
import { Int_WebsiteVisit } from 'src/models/websitevisit';

@Table({
  tableName: TABLE_NAMES.TBL_WEBSITE_VISIT,
  modelName: 'WebsiteVisitTable',
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at',
})
export class WebsiteVisitTable extends Model<Int_WebsiteVisit> {
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  })
  declare visit_id: number;

  // `declare`, like visit_id: a plain class field would hide the value Sequelize
  // reads and saves (TypeScript target ES2023), so it would never reach the table.
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare visit_date: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare visits: number;
}
