import {  Injectable } from "@angular/core";



@Injectable({
    providedIn:'root'
})


export class UuidService{

    constructor(){}

    uuid(){
        return Date.now().toString()
    }
}