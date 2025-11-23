import { Controller } from "@nestjs/common";
import { BookMarkService } from "./bookmark.service";

Controller()
export class BookMarkController{
    constructor(private readonly bookService:BookMarkService) {}
}