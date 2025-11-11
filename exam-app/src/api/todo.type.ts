export interface IImage {
    id: number,
    imageName:string
}

export interface IData {
    id: number,
    isCompleted: boolean,
    images: IImage[],
    name: string,
    description: string,
}


export interface IGetData {
    data: IData[],
    errors: string[],
    statusCode:number
}