import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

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

    /** Server-issued CAPTCHA challenge identifier. */
    @IsString()
    @IsNotEmpty({ message: 'Please load the CAPTCHA and try again.' })
    captchaId!: string;

    /** The user's answer to the CAPTCHA addition question. */
    @IsString()
    @IsNotEmpty({ message: 'Please enter the answer to the sum.' })
    @MaxLength(20)
    captchaAnswer!: string;

    /** Page the form was submitted from, for context in the notification. */
    @IsOptional()
    @IsString()
    @MaxLength(200)
    page?: string;
}
