export interface ImagePickerResult {
    uri: string;
    base64: string | null;
    fileName: string;
    fileSize?: number;
}
