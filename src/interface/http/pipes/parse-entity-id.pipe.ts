import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { isUUID } from 'class-validator';

@Injectable()
export class ParseEntityIdPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    const normalized = value.trim().toLowerCase();
    if (!isUUID(normalized)) {
      throw new BadRequestException('Validation failed (uuid is expected)');
    }

    return normalized;
  }
}
