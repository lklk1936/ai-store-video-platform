import { IsString, IsBoolean, IsOptional } from 'class-validator';

export class UpdateApiDto {
  @IsString()
  @IsOptional()
  endpoint?: string;

  @IsString()
  @IsOptional()
  apiKey?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}