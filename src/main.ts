class Customer {
  static nextId = 1;
  id: number;
  name: string;
  email: string;
  phone: string;
  constructor(name: string, email: string, phone: string) {
    this.id = Customer.nextId++;
    this.name = name;
    this.email = email;
    this.phone = phone;
  }
  getDetails(): string {
    return `ID: ${this.id}\n, Name: ${this.name}\n, Email: ${this.email}\n, Phone: ${this.phone}\n`;
  }
}

abstract class Vehicle {
  static nextId = 1;
  id: number;
  type: string;
  rentalPricePerDay: number;
  isAvailable: boolean;
  constructor(type: string, rentalPricePerDay: number) {
    this.id = Vehicle.nextId++;
    this.type = type;
    this.rentalPricePerDay = rentalPricePerDay;
    this.isAvailable = true;
  }
  rent(): void {
    if (this.isAvailable) {
      this.isAvailable = false;
    } else {
      console.log(`${this.id} da duoc thue.`);
    }
  }
  returnVehicle(): void {
    if (!this.isAvailable) {
      this.isAvailable = true;
    } else {
      console.log(`${this.id} chua duoc tra lai.`);
    }
  }
  abstract calculateRentalCost(days: number): number;
  abstract getFeatures(): string[];
  abstract getInsurancePolicy(): string;
  getInfo(): string {
    return `ID: ${this.id}\n, Type: ${this.type}\n, Price/Day: ${this.rentalPricePerDay}\n, Available: ${this.isAvailable}\n`;
  }
}

class Car extends Vehicle {
  features: "Điều hòa" | "GPS dẫn đường";
  insurance: "Bảo hiểm toàn diện, miễn thường $500";
  constructor(
    type: string,
    rentalPricePerDay: number,
    features: "Điều hòa" | "GPS dẫn đường",
    insurance: "Bảo hiểm toàn diện, miễn thường $500"
  ) {
    super(type, rentalPricePerDay);
    this.features = features;
    this.insurance = insurance;
  }
  calculateRentalCost(days: number): number {
    return this.rentalPricePerDay * days;
  }
  getFeatures(): string[] {
    return [this.features];
  }
  getInsurancePolicy(): string {
    return this.insurance;
  }
}

class Motorcycle extends Vehicle {
  features: "Mũ bảo hiểm đi kèm";
  insurance: "Bảo hiểm trách nhiệm dân sự cơ bản";
  constructor(
    type: string,
    rentalPricePerDay: number,
    features: "Mũ bảo hiểm đi kèm",
    insurance: "Bảo hiểm trách nhiệm dân sự cơ bản"
  ) {
    super(type, rentalPricePerDay);
    this.features = features;
    this.insurance = insurance;
  }
  calculateRentalCost(days: number): number {
    return this.rentalPricePerDay * days;
  }
  getFeatures(): string[] {
    return [this.features];
  }
  getInsurancePolicy(): string {
    return this.insurance;
  }
}

class Truck extends Vehicle {
  features: "Thùng hàng lớn" | "Bửng nâng thủy lực";
  insurance: "Bảo hiểm hàng hóa và phương tiện thương mại";
  constructor(
    type: string,
    rentalPricePerDay: number,
    features: "Thùng hàng lớn" | "Bửng nâng thủy lực",
    insurance: "Bảo hiểm hàng hóa và phương tiện thương mại"
  ) {
    super(type, rentalPricePerDay);
    this.features = features;
    this.insurance = insurance;
  }
  calculateRentalCost(days: number): number {
    return this.rentalPricePerDay * days;
  }
  getFeatures(): string[] {
    return [this.features];
  }
  getInsurancePolicy(): string {
    return this.insurance;
  }
}

class Rental {
  static nextId = 1;
  rentalId: number;
  customer: string;
  vehicle: string;
  days: number;
  totalCost: number;
  constructor(
    customer: string,
    vehicle: string,
    days: number,
    totalCost: number
  ) {
    this.rentalId = Rental.nextId++;
    this.customer = customer;
    this.vehicle = vehicle;
    this.days = days;
    this.totalCost = totalCost;
  }
  getDetail(): string {
    return `Rental ID: ${this.rentalId}\n, Customer: ${this.customer}\n, Vehicle: ${this.vehicle}\n, Days: ${this.days}\n, Total Cost: ${this.totalCost}\n`;
  }
}

class RentalAgency {
  vehicles: Vehicle[] = [];
  customers: Customer[] = [];
  rentals: Rental[] = [];
  addVehicle(vehicle: Vehicle): void {
    this.vehicles.push(vehicle);
  }
  addCustomer(customer: Customer): void {
    this.customers.push(customer);
  }
  rentVehicle(
    customerId: number,
    vehicleId: number,
    days: number
  ): Rental | null {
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
    let rental = new Rental(
      customer.getDetails(),
      vehicle.getInfo(),
      days,
      total
    );
    this.rentals.push(rental);
    return rental;
  }
  returnVehicle(vehicleId: number): void {
    let vehicle = this.vehicles.find((v) => v.id === vehicleId);
    if (!vehicle) {
      console.log("Phuong tien khong ton tai.");
      return;
    }
    vehicle.returnVehicle();
  }
  listAvailableVehicles(): void {
    let vehicles = this.vehicles.filter((v) => v.isAvailable);
    console.log("Danh sach xe con trong:");
    vehicles.forEach((i) => {
      console.log(`(+) ${i.getInfo()}`);
    });
  }
  listCustomerRentals(customerId: number): void {
    let rentInfo = this.rentals.filter((rental) =>
      rental.customer.includes(`ID: ${customerId}`)
    );
    if (rentInfo.length === 0) {
      console.log("Chua co hop dong nao.");
      return;
    }
    console.log(`Danh sach hop dong cua khach hang ${customerId} la:`);
    rentInfo.forEach((i) => {
      console.log(`(+) ${i.getDetail()}`);
    });
  }
  calculateTotalRevenue(): number {
    return this.rentals.reduce((total, rental) => total + rental.totalCost, 0);
  }
  getVehicleFeatures(vehicleId: number): void {
    let vehicle = this.vehicles.find((v) => v.id === vehicleId);
    if (!vehicle) {
      console.log("Phuong tien khong ton tai.");
      return;
    }
    console.log(`Tinh nang la: ${vehicle.getFeatures().join(", ")}`);
  }
  getVehicleInsurance(vehicleId: number): void {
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
if (rental1) console.log(rental1.getDetail());
if (rental2) console.log(rental2.getDetail());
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
