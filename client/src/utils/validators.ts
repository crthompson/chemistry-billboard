import { isEmail } from 'validator';

export const validateEmail = (email: string): boolean => {
    return isEmail(email);
};

export const validateRequired = (value: string): boolean => {
    return value.trim() !== '';
};

export const validateLength = (value: string, min: number, max: number): boolean => {
    return value.length >= min && value.length <= max;
};

export const validateDrawingEntry = (name: string, email: string): boolean => {
    return validateRequired(name) && validateRequired(email) && validateEmail(email);
};