export interface IColleges {
  total: number;
  pages: number;
  page: number;
  nextPage: boolean;
  prevPage: boolean;
  data: College[];
}

export interface College {
  id: string;
  name: string;
  code: string;
  createdAt: Date;
  updatedAt: Date;
  departments: Department[];
}

export interface Department {
  id: string;
  name: string;
  code: string;
}

export interface IEVents {
  total: number;
  pages: number;
  page: number;
  nextPage: boolean;
  prevPage: boolean;
  data: Event[];
}

export interface Event {
  id: string;
  title: string;
  content: string;
  media: Media;
  organizers: Organizers | null;
  location: string;
  date: Date;
  startTime: null;
  endTime: null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  categories: CategoryElement[];
}

export interface CategoryElement {
  categoryId: number;
  category: CategoryCategory;
}

export interface CategoryCategory {
  name: string;
  image: null;
}

export interface Media {
  [key: number]: {
    url: string;
    blur: string | null;
    width: number | null;
    height: number | null;
    duration: number | null;
  };
}

export interface Organizers {
  [key: number]: {
    name: string;
    url: string;
    image: {
      url: string | null;
      blur: string | null;
      width: number | null;
      height: number | null;
    };
  };
}


export interface IUsers {
    total:    number;
    pages:    number;
    page:     number;
    nextPage: boolean;
    prevPage: boolean;
    data:     User[];
}

export interface User {
    id:              string;
    name:            string;
    regNo:           string;
    email:           string;
    phone:           string;
    emailVerified:   null;
    image:           null | string;
    password:        string;
    createdAt:       Date;
    updatedAt:       Date;
    posts:           Post[];
    events:          EventElement[];
    programme:       ProgrammeElement[];
    leadingUnits:    any[];
    subscribedUnits: any[];
    userRoles:       any[];
}

export interface EventElement {
    id:         string;
    title:      string;
    content:    string;
    media:      Media;
    organizers: Organizers;
    location:   string;
    date:       Date;
    startTime:  null;
    endTime:    null;
    createdAt:  Date;
    updatedAt:  Date;
    event:      EventEvent;
}

export interface EventEvent {
    id:            string;
    name:          string;
    regNo:         string;
    email:         string;
    phone:         string;
    emailVerified: null;
    image:         string;
    password:      string;
    createdAt:     Date;
    updatedAt:     Date;
}

export interface Media {
    "1": The1;
}

export interface The1 {
    url:      string;
    blur:     string;
    width:    number;
    height:   number;
    duration: null;
}

export interface Organizers {
}

export interface Post {
    id:           string;
    media:        { [key: string]: The1 };
    type:         string;
    title:        string;
    content:      string;
    availability: boolean;
    createdAt:    Date;
    updatedAt:    Date;
}

export interface ProgrammeElement {
    programmeId:      string;
    startYear:        number;
    currentStudyYear: number;
    programme:        ProgrammeProgramme;
}

export interface ProgrammeProgramme {
    id:           string;
    name:         string;
    code:         string;
    years:        number;
    departmentId: string;
    createdAt:    Date;
    updatedAt:    Date;
    department:   Department;
}

export interface Department {
    id:        string;
    name:      string;
    code:      string;
    collegeId: string;
    createdAt: Date;
    updatedAt: Date;
    college:   College;
}

export interface College {
    id:        string;
    name:      string;
    code:      string;
    createdAt: Date;
    updatedAt: Date;
}

export interface IPosts {
    total:    number;
    pages:    number;
    page:     number;
    nextPage: boolean;
    prevPage: boolean;
    data:     UserPost[];
}

export interface UserPost {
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
    user:            PostUser;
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

export interface PostUser {
    id:    string;
    name:  string;
    email: string;
    phone: string;
    image: string;
    regNo: string;
}
