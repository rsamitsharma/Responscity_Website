import { Transform } from 'class-transformer';
import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

/** The "Got a project — Let's talk" form on the home page. */
export class ContactRequestDto {
    @IsString()
    @IsNotEmpty({ message: 'Name is required.' })
    @MaxLength(120)
    name!: string;

    @IsEmail({}, { message: 'A valid email address is required.' })
    @MaxLength(254)
    email!: string;

    @IsString()
    @IsNotEmpty({ message: 'Contact number is required.' })
    @MaxLength(40)
    phone!: string;

    /** One of the select's options: a service from the Solutions page (e.g. Disaster Command Center) or Others. */
    @IsString()
    @IsNotEmpty({ message: 'Please choose what your requirement is.' })
    @MaxLength(120)
    project!: string;

    @IsOptional()
    @IsString()
    @MaxLength(5000)
    message?: string;

    /** "I want an NDA to protect my idea". */
    @IsOptional()
    @Transform(({ value }) => value === true || value === 'true' || value === 'on')
    @IsBoolean()
    nda?: boolean;

    /** Page the form was submitted from, for context in the notification. */
    @IsOptional()
    @IsString()
    @MaxLength(200)
    page?: string;
}
