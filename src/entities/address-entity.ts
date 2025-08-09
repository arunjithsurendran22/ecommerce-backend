class AddressEntity {
    documentStatus: boolean;
    userId: string;
    fullName: string;
    email: string;
    countryCode: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipcode: string;
    latitude: number;
    longitude: number;
    location: object;
    primary: boolean;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;
  
    constructor(
      documentStatus: boolean,
      userId: string,
      fullName: string,
      email: string,
      countryCode: string,
      phone: string,
      address: string,
      city: string,
      state: string,
      zipcode: string,
      lat: number,
      lng: number,
      location: object,
      primary: boolean,
      createdUser: string | null,
      createdAt: Date | null,
      updatedUser: string | null,
      updatedAt: Date | null
    ) {
      this.documentStatus = documentStatus;
      this.userId = userId;
      this.fullName = fullName;
      this.email = email;
      this.countryCode = countryCode;
      this.phone = phone;
      this.address = address;
      this.city = city;
      this.state = state;
      this.zipcode = zipcode;
      this.latitude = lat;
      this.longitude = lng;
      this.location = location;
      this.primary = primary;
      this.createdUser = createdUser;
      this.createdAt = createdAt;
      this.updatedUser = updatedUser;
      this.updatedAt = updatedAt;
    }
  }
  
  export default AddressEntity;
  