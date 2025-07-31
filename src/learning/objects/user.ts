export class User {
  username: string;
  password: string;
  age: number;
  isActive = true;
  email: string;
  readonly role: string = "user"; //pouze pro čtení, bud hardkodovane nebo nastavit k kontruktoru

  constructor(username: string, password: string, age: number, email: string) {
    this.username = username;
    this.password = password;
    this.age = age;
    this.email = email;
    console.log(
      `Vytvořen uživatel: ${this.username} ve věku ${this.age}, aktivován: ${this.isActive}`
    );
  }
  getUsername(): string {
    return this.username;
  }

  logUser(): void {
    console.log(
      `Uživatel: ${this.username} ve věku ${this.age}, aktivován: ${this.isActive}`
    );
  }

  setAge(newAge: number): void {
    this.age = newAge;
  }

  getEmail(): string {
    return this.email;
  }
}
