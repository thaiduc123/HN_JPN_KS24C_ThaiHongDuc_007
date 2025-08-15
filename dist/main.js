"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Customer {
    static nextId = 1;
    id;
    name;
    email;
    phone;
    constructor(name, email, phone) {
        this.id = Customer.nextId++;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails() {
        return `ID: ${this.id}\n, Name: ${this.name}\n, Email: ${this.email}\n, Phone: ${this.phone}\n`;
    }
}
class Vehicle {
    static nextId = 1;
    id;
    type;
    rentalPricePerDay;
    isAvailable;
    constructor(type, rentalPricePerDay) {
        this.id = Vehicle.nextId++;
        this.type = type;
        this.rentalPricePerDay = rentalPricePerDay;
        this.isAvailable = true;
    }
    rent() {
        if (this.isAvailable) {
            this.isAvailable = false;
        }
        else {
            console.log(`${this.id} da duoc thue.`);
        }
    }
    returnVehicle() {
        if (!this.isAvailable) {
            this.isAvailable = true;
        }
        else {
            console.log(`${this.id} chua duoc tra lai.`);
        }
    }
    getInfo() {
        return `ID: ${this.id}\n, Type: ${this.type}\n, Price/Day: ${this.rentalPricePerDay}\n, Available: ${this.isAvailable}\n`;
    }
}
class Car extends Vehicle {
    features;
    insurance;
    constructor(type, rentalPricePerDay, features, insurance) {
        super(type, rentalPricePerDay);
        this.features = features;
        this.insurance = insurance;
    }
    calculateRentalCost(days) {
        return this.rentalPricePerDay * days;
    }
    getFeatures() {
        return [this.features];
    }
    getInsurancePolicy() {
        return this.insurance;
    }
}
class Motorcycle extends Vehicle {
    features;
    insurance;
    constructor(type, rentalPricePerDay, features, insurance) {
        super(type, rentalPricePerDay);
        this.features = features;
        this.insurance = insurance;
    }
    calculateRentalCost(days) {
        return this.rentalPricePerDay * days;
    }
    getFeatures() {
        return [this.features];
    }
    getInsurancePolicy() {
        return this.insurance;
    }
}
class Truck extends Vehicle {
    features;
    insurance;
    constructor(type, rentalPricePerDay, features, insurance) {
        super(type, rentalPricePerDay);
        this.features = features;
        this.insurance = insurance;
    }
    calculateRentalCost(days) {
        return this.rentalPricePerDay * days;
    }
    getFeatures() {
        return [this.features];
    }
    getInsurancePolicy() {
        return this.insurance;
    }
}
class Rental {
    static nextId = 1;
    rentalId;
    customer;
    vehicle;
    days;
    totalCost;
    constructor(customer, vehicle, days, totalCost) {
        this.rentalId = Rental.nextId++;
        this.customer = customer;
        this.vehicle = vehicle;
        this.days = days;
        this.totalCost = totalCost;
    }
    getDetail() {
        return `Rental ID: ${this.rentalId}\n, Customer: ${this.customer}\n, Vehicle: ${this.vehicle}\n, Days: ${this.days}\n, Total Cost: ${this.totalCost}\n`;
    }
}
class RentalAgency {
    vehicles = [];
    customers = [];
    rentals = [];
    addVehicle(vehicle) {
        this.vehicles.push(vehicle);
    }
    addCustomer(customer) {
        this.customers.push(customer);
    }
    rentVehicle(customerId, vehicleId, days) {
        let customer = this.customers.find((c) => c.id === customerId);
        let vehicle = this.vehicles.find((v) => v.id === vehicleId);
        if (!customer || !vehicle) {
            console.log("Khach hang hoac phuong tien khong ton tai.");
            return null;
        }
        if (!vehicle.isAvailable) {
            console.log(`${vehicle.getInfo()} da cho thue.`);
            return null;
        }
        vehicle.rent();
        let total = vehicle.calculateRentalCost(days);
        let rental = new Rental(customer.getDetails(), vehicle.getInfo(), days, total);
        this.rentals.push(rental);
        return rental;
    }
    returnVehicle(vehicleId) {
        let vehicle = this.vehicles.find((v) => v.id === vehicleId);
        if (!vehicle) {
            console.log("Phuong tien khong ton tai.");
            return;
        }
        vehicle.returnVehicle();
    }
    listAvailableVehicles() {
        let vehicles = this.vehicles.filter((v) => v.isAvailable);
        console.log("Danh sach xe con trong:");
        vehicles.forEach((i) => {
            console.log(`(+) ${i.getInfo()}`);
        });
    }
    listCustomerRentals(customerId) {
        let rentInfo = this.rentals.filter((rental) => rental.customer.includes(`ID: ${customerId}`));
        if (rentInfo.length === 0) {
            console.log("Chua co hop dong nao.");
            return;
        }
        console.log(`Danh sach hop dong cua khach hang ${customerId} la:`);
        rentInfo.forEach((i) => {
            console.log(`(+) ${i.getDetail()}`);
        });
    }
    calculateTotalRevenue() {
        return this.rentals.reduce((total, rental) => total + rental.totalCost, 0);
    }
    getVehicleFeatures(vehicleId) {
        let vehicle = this.vehicles.find((v) => v.id === vehicleId);
        if (!vehicle) {
            console.log("Phuong tien khong ton tai.");
            return;
        }
        console.log(`Tinh nang la: ${vehicle.getFeatures().join(", ")}`);
    }
    getVehicleInsurance(vehicleId) {
        let vehicle = this.vehicles.find((v) => v.id === vehicleId);
        if (!vehicle) {
            console.log("Phuong tien khong ton tai.");
            return;
        }
        console.log(`Chinh sach bao hiem la: ${vehicle.getInsurancePolicy()}`);
    }
}
const agency = new RentalAgency();
agency.addVehicle(new Car("Car", 500, "Điều hòa", "Bảo hiểm toàn diện, miễn thường $500"));
agency.addVehicle(new Car("Car", 650, "GPS dẫn đường", "Bảo hiểm toàn diện, miễn thường $500"));
agency.addVehicle(new Motorcycle("Motorcycle", 200, "Mũ bảo hiểm đi kèm", "Bảo hiểm trách nhiệm dân sự cơ bản"));
agency.addVehicle(new Truck("Truck", 800, "Thùng hàng lớn", "Bảo hiểm hàng hóa và phương tiện thương mại"));
agency.addCustomer(new Customer("Nguyễn Văn A", "a@example.com", "0123456789"));
agency.addCustomer(new Customer("Trần Thị B", "b@example.com", "0987654321"));
console.log("\n--- Xe có sẵn ban đầu ---");
agency.listAvailableVehicles();
console.log("\n--- Khách hàng thuê xe ---");
let rental1 = agency.rentVehicle(1, 1, 3);
let rental2 = agency.rentVehicle(2, 3, 2);
if (rental1)
    console.log(rental1.getDetail());
if (rental2)
    console.log(rental2.getDetail());
agency.rentVehicle(1, 1, 1);
console.log("\n--- Xe còn trống sau khi thuê ---");
agency.listAvailableVehicles();
console.log("\n--- Hợp đồng của khách hàng 1 ---");
agency.listCustomerRentals(1);
agency.getVehicleFeatures(2);
agency.getVehicleInsurance(2);
console.log("\n--- Khách trả xe ---");
agency.returnVehicle(1);
console.log("\n--- Xe còn trống sau khi trả ---");
agency.listAvailableVehicles();
console.log(`\nTổng doanh thu: ${agency.calculateTotalRevenue()}`);
//# sourceMappingURL=main.js.map