import { ArgumentsHost, Catch, ExceptionFilter, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { MongoServerError } from 'mongodb';

@Catch(MongoServerError)
export class MongoExceptionFilter implements ExceptionFilter {
    catch(exception: MongoServerError) {
        switch (exception.code) {
            case 11000:
                throw new ConflictException(exception.errorResponse);
            default:
                throw new InternalServerErrorException(exception.errorResponse);
        }
    }
}
