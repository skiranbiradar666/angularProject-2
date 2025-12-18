import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Student Informtion';

  skills = ["JS", "TS", "Angular", "Node", "Sass"];
 softSkills = ["Communication", "Teamwork", "Problem Solving", "Leadership", "Time Management"];
 mobile = ["Android", "iOS", "Flutter", "React Native", "Swift"];
 designSkills = ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Canva"];
 databases = ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Redis"];
  books = [
  { title: 'Atomic Habits', author: 'James Clear', pages: 320, rating: 4.8 },
  { title: 'The Alchemist', author: 'Paulo Coelho', pages: 208, rating: 4.5 },
  { title: '1984', author: 'George Orwell', pages: 328, rating: 4.6 },
  { title: 'Clean Code', author: 'Robert C. Martin', pages: 464, rating: 4.7 },
  { title: 'Rich Dad Poor Dad', author: 'Robert Kiyosaki', pages: 336, rating: 4.4 }
];
 movies = [
  { title: 'Inception', year: 2010, genre: 'Sci-Fi', rating: 8.8 },
  { title: 'Interstellar', year: 2014, genre: 'Sci-Fi', rating: 8.6 },
  { title: 'The Dark Knight', year: 2008, genre: 'Action', rating: 9.0 },
  { title: 'Forrest Gump', year: 1994, genre: 'Drama', rating: 8.8 },
  { title: 'Avengers: Endgame', year: 2019, genre: 'Action', rating: 8.4 }
];
 cars = [
  { brand: 'Toyota', model: 'Corolla', year: 2021, fuel: 'Petrol' },
  { brand: 'Tesla', model: 'Model 3', year: 2023, fuel: 'Electric' },
  { brand: 'Ford', model: 'Mustang', year: 2020, fuel: 'Petrol' },
  { brand: 'BMW', model: 'X5', year: 2022, fuel: 'Diesel' },
  { brand: 'Honda', model: 'Civic', year: 2019, fuel: 'Petrol' }
];
 products = [
  { name: 'Laptop', price: 800, category: 'Electronics', inStock: true },
  { name: 'Headphones', price: 120, category: 'Electronics', inStock: false },
  { name: 'Chair', price: 60, category: 'Furniture', inStock: true },
  { name: 'Notebook', price: 5, category: 'Stationery', inStock: true },
  { name: 'Smartphone', price: 700, category: 'Electronics', inStock: true }
];
 smartphones = [
  { brand: 'Apple', model: 'iPhone 14', year: 2022, os: 'iOS' },
  { brand: 'Samsung', model: 'Galaxy S23', year: 2023, os: 'Android' },
  { brand: 'Google', model: 'Pixel 7', year: 2022, os: 'Android' },
  { brand: 'OnePlus', model: '11R', year: 2023, os: 'Android' },
  { brand: 'Xiaomi', model: '13 Pro', year: 2023, os: 'Android' }
];




}
