// Employee Type
type Employee = {
    id: number;
    name: string;
};

// Manager Type
type Manager = {
    department: string;
    role: string;
};

// Combining Types Using Intersection (&)
type ManagerWithEmployeeInfo = Employee & Manager;

const manager: ManagerWithEmployeeInfo = {
    id: 123,
    name: "Kizie Basu",
    department: "Acting",
    role: "Lead Actor"
};

console.log(manager.id);
console.log(manager.name);
console.log(manager.department);
console.log(manager.role);