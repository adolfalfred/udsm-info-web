export interface IPosts {
    total:    number;
    pages:    number;
    page:     number;
    nextPage: boolean;
    prevPage: boolean;
    data:     Post[];
}

export interface Post {
    id:              string;
    media:           { [key: string]: Media };
    type:            string;
    title:           string;
    content:         string;
    availability:    boolean;
    userId:          string;
    createdAt:       Date;
    updatedAt:       Date;
    postCategories:  any[];
    postColleges:    any[];
    postDepartments: any[];
    postProgrammes:  any[];
    postUnits:       PostUnit[];
    user:            User;
}

export interface Media {
    url:      string;
    blur:     string;
    width:    number;
    height:   number;
    duration: null;
}

export interface PostUnit {
    unitId: string;
    unit:   Unit;
}

export interface Unit {
    name:        UnitName;
    description: null;
    unitTypeId:  number;
    unitType:    UnitType;
}

export enum UnitName {
    CoICTHostels = "CoICT Hostels",
    MagufuliHostels = "Magufuli Hostels",
}

export interface UnitType {
    name:        UnitTypeName;
    description: null;
}

export enum UnitTypeName {
    Hostel = "Hostel",
}

export interface User {
    id:    string;
    name:  string;
    email: string;
    phone: string;
    image: string;
    regNo: string;
}