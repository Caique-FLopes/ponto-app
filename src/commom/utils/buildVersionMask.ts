export const buildVersionMask = (value: string) : string =>{
    if (value.includes('.')) return value;
    return `${value}.0`;
}
