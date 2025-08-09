
 class ChatsEntity  {
  _id: string | null;
  documentStatus: boolean;
  ticketId: string;
  senderId: string;
  receiverId: string;
  senderType: string;
  receiverType: string;
  message: string;
  dateSent: Date;
  createdUser: string | null;
  updatedUser: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;

  constructor(
    _id: string | null,
    documentStatus: boolean,
    ticketId: string,
    senderId: string,
    receiverId: string,
    senderType: string,
    receiverType: string,
    message: string,
    dateSent: Date,
    createdUser: string | null = null,
    updatedUser: string | null = null,
    createdAt: Date | null = null,
    updatedAt: Date | null = null
  ) {
    this._id = _id
    this.documentStatus = documentStatus;
    this.ticketId = ticketId;
    this.senderId = senderId;
    this.receiverId = receiverId;
    this.senderType = senderType;
    this.receiverType = receiverType;
    this.message = message;
    this.dateSent = dateSent;
    this.createdUser = createdUser;
    this.updatedUser = updatedUser;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

export default ChatsEntity