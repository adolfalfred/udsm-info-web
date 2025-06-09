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
