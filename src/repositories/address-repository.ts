import { IAddress } from '../models/address/address-model';
import ADDRESS from '../models/address/address';
import AddressEntity from '../entities/address-entity';

/**
 * Add new address to the database
 * @param {AddressEntity} addressEntity
 * @returns {Promise<IAddress>}
 */
const createAddress = async (addressEntity: AddressEntity): Promise<IAddress> => {
  const address = await new ADDRESS(addressEntity).save();
  return address;
};

/**
 * Update address data
 * @param {AddressEntity} addressEntity
 * @param {string} id
 * @returns {Promise<IAddress | null>}
 */
const updateAddress = async (addressEntity: AddressEntity, id: string): Promise<IAddress | null> => {
  const address = await ADDRESS.findByIdAndUpdate(id, addressEntity, { new: true });
  return address;
};

/**
 * Update address partial
 * @param {string} id
 * @returns {Promise<IAddress | null>}
 */
const updateAddressPartial = async (id: string, obj: any): Promise<IAddress | null> => {
  const address = await ADDRESS.findByIdAndUpdate(id, obj, { new: true });
  return address;
};

/**
 * Soft delete address
 * @param {string} id
 * @param {object} update
 * @returns {Promise<IAddress | null>}
 */
const deleteAddress = async (id: string, update: object): Promise<IAddress | null> => {
  const address = await ADDRESS.findByIdAndUpdate(id, update, { new: true });
  return address;
};

/**
 * Get all addresses (active) by userId
 * @param {string} userId
 * @returns {Promise<IAddress[]>}
 */
const getAddresses = async (userId: string): Promise<IAddress[]> => {
  const addresses = await ADDRESS.find({ userId: userId, documentStatus: true });
  
  
  return addresses;
};

/**
 * Get address by ID
 * @param {string} id
 * @returns {Promise<IAddress | null>}
 */
const getAddressById = async (id: string): Promise<IAddress | null> => {
  const address = await ADDRESS.findById(id);
  return address;
};

/**
 * Get primary address by user id
 * @param userId 
 * @returns 
 */
const getPrimaryAddressByUserId = async (userId: string): Promise<IAddress | null> => {
  return await ADDRESS.findOne({ userId, primary: true }).exec();
};

export default {
  createAddress,
  updateAddress,
  deleteAddress,
  getAddresses,
  getAddressById,
  getPrimaryAddressByUserId,
  updateAddressPartial
};
