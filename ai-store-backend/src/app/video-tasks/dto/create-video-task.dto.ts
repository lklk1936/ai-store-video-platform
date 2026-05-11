import { IsString, IsNotEmpty, IsArray, IsOptional } from 'class-validator';

class MaterialDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  type: string;

  @IsString()
  @IsNotEmpty()
  size: string;

  @IsString()
  @IsNotEmpty()
  path: string;
}

export class CreateVideoTaskDto {
  @IsString()
  @IsNotEmpty()
  storeName: string;

  @IsString()
  @IsNotEmpty()
  storeType: string;

  @IsString()
  @IsNotEmpty()
  marketingGoal: string;

  @IsString()
  @IsNotEmpty()
  videoStyle: string;

  @IsString()
  @IsOptional()
  referenceVideo?: string;

  @IsArray()
  @IsOptional()
  materials?: MaterialDto[];

  @IsNotEmpty()
  userId: number;
}