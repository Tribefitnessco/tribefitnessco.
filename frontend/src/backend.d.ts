import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Product {
    id: string;
    name: string;
    description: string;
    affiliateUrl: string;
    discountBadge?: string;
    category: string;
    rating: number;
    image: ExternalBlob;
    price: bigint;
    reviewCount: bigint;
    keyBenefits: Array<string>;
}
export interface BlogArticle {
    id: string;
    title: string;
    content: string;
    date: string;
    author: string;
    excerpt: string;
    image: ExternalBlob;
}
export interface backendInterface {
    addArticle(article: BlogArticle): Promise<void>;
    addProduct(product: Product): Promise<void>;
    deleteProduct(productId: string): Promise<void>;
    getAllArticles(): Promise<Array<BlogArticle>>;
    getAllProducts(): Promise<Array<Product>>;
    getArticle(id: string): Promise<BlogArticle>;
    getProduct(id: string): Promise<Product>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    updateProduct(product: Product): Promise<void>;
}
