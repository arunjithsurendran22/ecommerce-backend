class TimeSlotEntity {
    documentStatus: boolean;
    timeSlotDate: Date | null;
    fromTime: string | null;
    toTime: string | null;
    capacity: number;
    usedCount: number;
    slotType: string;
    store: string;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;
  
    constructor(
      documentStatus: boolean,
      timeSlotDate: Date | null,
      fromTime: string | null,
      toTime: string | null,
      capacity: number,
      usedCount: number,
      slotType: string,
      store: string,
      createdUser: string | null,
      createdAt: Date | null,
      updatedUser: string | null,
      updatedAt: Date | null
    ) {
      this.documentStatus = documentStatus;
      this.timeSlotDate = timeSlotDate;
      this.fromTime = fromTime;
      this.toTime = toTime;
      this.capacity = capacity;
      this.usedCount = usedCount;
      this.slotType = slotType;
      this.store = store;
      this.createdUser = createdUser;
      this.createdAt = createdAt;
      this.updatedUser = updatedUser;
      this.updatedAt = updatedAt;
    }
  }
  
  export default TimeSlotEntity;
  