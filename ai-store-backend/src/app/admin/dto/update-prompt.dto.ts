import { IsString, IsBoolean, IsOptional } from 'class-validator';

export class UpdatePromptDto {
  @IsString()
  @IsOptional()
  content?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}