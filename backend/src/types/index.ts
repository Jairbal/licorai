export interface Licoreria {
    id: number;
    name: string;
    address: string;
    phone: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface LicoreriaRequest {
    name: string;
    address: string;
    phone: string;
}