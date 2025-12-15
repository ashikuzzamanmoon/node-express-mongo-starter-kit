import { Schema, model } from 'mongoose';
import { TUser } from './user.interface';
import validator from 'validator';
import bcrypt from 'bcrypt'
import config from '../../config';

const userSchema = new Schema<TUser>(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            maxLength: [20, "Name can not be more than 20 characters"],
        },
        email: {
            type: String,
            required: true,
            unique: true,
            validate: {
                validator: (value: string) => validator.isEmail(value),
                message: '{VALUE} is not a valid email type'
            }
        },
        password: {
            type: String,
            required: true,
            select: 0
        }
    },
    {
        timestamps: true
    }
);

// Pre-save middleware: Passwords will be hashed before being saved to the database.
userSchema.pre('save', async function (next) {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const user = this;

    // The password will only be hashed if it is modified.
    if (user.isModified('password')) {
        user.password = await bcrypt.hash(user.password, Number(config.bcrypt_salt_rounds));
    }
    next();
});

// Post-save middleware: Removing password from response object after saving
userSchema.post('save', function (doc, next) {
    doc.password = '';
    next();
});


export const UserModel = model<TUser>('User', userSchema);