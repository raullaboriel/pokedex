import { ArgumentsHost, Catch, ExceptionFilter, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { MongoServerError } from 'mongodb'; // Use MongoServerError from 'mongodb'

@Catch(MongoServerError)
export class MongoExceptionFilter implements ExceptionFilter {
    catch(exception: MongoServerError) {
        switch (exception.code) {
            case 11000:
                throw new ConflictException(`${Object.keys(exception.keyPattern)[0]} already exists`);
            default:
                throw new InternalServerErrorException('Internal Server Error');
        }
    }
}
