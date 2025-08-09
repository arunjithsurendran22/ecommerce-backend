import PRODUCT from '../models/product/product';
import ProductEntity from '../entities/product-entity';
import { IProduct } from '../models/product/product-model';
import { ISubProduct } from '../models/sub-product/sub-product-model';
import SUB_PRODUCT from '../models/sub-product/sub-product';
import SubProductEntity from '../entities/sub-product-entity';
import { Types } from 'mongoose';

/**
 * Add new product to the database
 * @param {ProductEntity} productEntity
 * @returns {Promise<IProduct>}
 */
const createProduct = async (productEntity: ProductEntity): Promise<IProduct> => {
    const product = await new PRODUCT(productEntity).save();
    return product;
};

/**
 * Save sub product id inside main product
 * @param mainProductId 
 * @param subProductId 
 * @returns 
 */
const saveSubProductId = async (mainProductId: string, subProductId: string) => {
    return await PRODUCT.findByIdAndUpdate(mainProductId, { $addToSet: { subProducts: new Types.ObjectId(subProductId) } });
};

/**
 * add new sub product under a product
 * @param subProductEntity 
 * @returns 
 */
const createNewSubProduct = async (subProductEntity: SubProductEntity): Promise<ISubProduct> => {
    const subProduct = await new SUB_PRODUCT(subProductEntity).save();
    return subProduct;
};

/**
 * 
 * @param storeId 
 * @param pageNumber 
 * @param pageSize 
 * @param searchTag 
 * @param category 
 * @param priceFrom 
 * @param priceTo 
 * @param rating 
 * @returns 
 */
const getProductsForUser = async (
    pageNumber?: number,
    pageSize?: number
  ): Promise<{ products: IProduct[]; count: number; hasNext: boolean }> => {
    const match: Record<string, any> = { documentStatus: true }; // keep only live docs
  
    // Count first
    const count = await PRODUCT.countDocuments(match);
  
    // Build pipeline
    const pipeline: any[] = [
      { $match: match },
      { $sort: { createdAt: -1 } },
      {
        $project: {
          _id: 1,
          documentStatus: 1,
          name: 1,
          description: 1,
          category: 1,
          images: 1,
          mrp: 1,
          sellingPrice: 1,
          discountPercentage: 1,
          rating: 1,
          ratingCount: 1,
          reviewCount: 1,
          createdUser: 1,
          createdAt: 1,
          updatedUser: 1,
          updatedAt: 1
        }
      }
    ];
  
    let hasNext = false;
  
    if (pageNumber && pageSize) {
      const skip = (pageNumber - 1) * pageSize;
      pipeline.push({ $skip: skip }, { $limit: pageSize });
      hasNext = count > skip + pageSize;
    }
  
    const products = await PRODUCT.aggregate(pipeline);
    return { products, count, hasNext };
  };

/**
 * Get product by ID
 * @param {string} id
 * @returns {Promise<IProduct | null>}
 */
const getProductById = async (id: string): Promise<IProduct | null> => {
    const product = await PRODUCT.findById(id, '_id sku name description category thumbnail images videoLink unit quantity stock mrp sellingPrice discountPercentage archived hasSubProducts subProducts rating ratingCount reviewCount express createdAt')
        .populate({
            path: 'subProducts',
            select: '_id mainProduct sku name description thumbnail images videoLink unit quantity mrp sellingPrice discountPercentage archived',
            match: { archived: false }
        })
    return product;
};

/**
 * 
 */

const getFavouriteProducts = async (favouriteProducts: Array<Types.ObjectId>, userId: string, storeId: string) => {

    //console.log(storeId)
    
    // Define find query
    let findQuery: any = {
        documentStatus: true,
        archived: false,
        _id: {$in: favouriteProducts}
    };

    let lookUpStock = {
        $lookup: {

            from: "cln_stock_keepings",
            let: { store: { $cond: { if: { $eq: [storeId , ''] }, then: new Types.ObjectId(), else: { $toObjectId: storeId } } }, product: "$_id", documentStatus: true },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [
                                { $eq: ['$store',  '$$store' ] },
                                { $eq: ['$product', "$$product"] },
                                { $eq: ['$documentStatus', "$documentStatus"] }
                            ]
                        }
                    }
                },
                {
                    $project: {
                        _id:0,
                        store: 1,
                        stock: 1
                    }
                }
            ],
            as: "stock"
        },
    }

    let project = {
        $project: {
            _id: 1,
            sku: 1,
            name: 1,
            description: 1,
            category: 1,
            thumbnail: 1,
            images: 1,
            videoLink: 1,
            unit: 1,
            quantity: 1,
            mrp: 1,
            sellingPrice: 1,
            discountPercentage: 1,
            archived: 1,
            hasSubProducts: 1,
            subProducts: 1,
            rating: 1,
            ratingCount: 1,
            reviewCount: 1,
            express: 1,
            createdAt: 1,
            stock: 1
        }
    }

    const addField = {
        $addFields: {
            stock: { $cond: { if: { $gt: [{ $size: '$stock' }, 0] }, then: { $first: "$stock" }, else: null } },
        },
      };

    const products = await PRODUCT.aggregate([
        { $match: findQuery },
        lookUpStock,
        addField,
        project
    ])

    
    return products;
}

/**
 * 
 * @param productIds 
 */
const getSubscriptionProductsForUser = async (productIds: any, userId: string, storeId: string) => {
    let findQuery: any = {
        documentStatus: true,
        archived: false,
        _id: {$in: productIds}
    };

    let lookUpStock = {
        $lookup: {

            from: "cln_stock_keepings",
            let: { store: { $cond: { if: { $eq: [storeId , ''] }, then: new Types.ObjectId(), else: { $toObjectId: storeId } } }, product: "$_id", documentStatus: true },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [
                                { $eq: ['$store',  '$$store' ] },
                                { $eq: ['$product', "$$product"] },
                                { $eq: ['$documentStatus', "$documentStatus"] }
                            ]
                        }
                    }
                },
                {
                    $project: {
                        _id:0,
                        store: 1,
                        stock: 1
                    }
                }
            ],
            as: "stock"
        },
    }

    const lookupFavourite = {
        $lookup: {
          from: 'cln_favourites',
          let: { userId: { $cond: { if: { $eq: [userId , ''] }, then: new Types.ObjectId(), else: { $toObjectId: userId } } }, productId:"$_id", documentStatus: true, isFavourite: true },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    {
                      $eq: ['$user', '$$userId'],
                    },
                    {
                      $eq: ['$product', '$$productId'],
                    },
                    {
                      $eq: ['$documentStatus', '$$documentStatus'],
                    },
                    {
                        $eq: ['$isFavourite', '$$isFavourite'],
                    }
                  ],
                },
              },
            },
          ],
          as: 'favouriteDetails',
        },
      };
  
      const addFavField = {
        $addFields: {
          isFavourite: { $cond: { if: { $gt: [{ $size: '$favouriteDetails' }, 0] }, then: true, else: false } },
        },
      };

    let project = {
        $project: {
            _id: 1,
            sku: 1,
            name: 1,
            description: 1,
            category: 1,
            thumbnail: 1,
            images: 1,
            videoLink: 1,
            unit: 1,
            quantity: 1,
            mrp: 1,
            sellingPrice: 1,
            discountPercentage: 1,
            archived: 1,
            hasSubProducts: 1,
            subProducts: 1,
            rating: 1,
            ratingCount: 1,
            reviewCount: 1,
            express: 1,
            createdAt: 1,
            isFavourite: 1,
            stock: 1
        }
    }

    const addField = {
        $addFields: {
            stock: { $cond: { if: { $gt: [{ $size: '$stock' }, 0] }, then: { $first: "$stock" }, else: null } },
        },
      };

    const products = await PRODUCT.aggregate([
        { $match: findQuery },
        lookupFavourite,
        addFavField,
        lookUpStock,
        addField,
        project
    ])
    return products;
}

/** */
const getExpressProductsForUser = async (userId: string, storeId: string, pageNumber: string, pageSize: string): Promise<{ products: IProduct[], count: number, hasNext: boolean }> => {

    console.log(userId, pageNumber, pageSize)

    let skip = 0;
    let limit = 12;
    let hasNext = false;

    if (pageSize) limit = parseInt(pageSize);
    if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

    // Define find query
    let findQuery: any = {
        documentStatus: true,
        archived: false,
        express: true
    };

    const count = await PRODUCT.countDocuments(findQuery);
    if (!pageSize) limit = count;

    let lookUpStock = {
        $lookup: {

            from: "cln_stock_keepings",
            let: { store: { $cond: { if: { $eq: [storeId , ''] }, then: new Types.ObjectId(), else: { $toObjectId: storeId } } }, product: "$_id", documentStatus: true },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [
                                { $eq: ['$store',  '$$store' ] },
                                { $eq: ['$product', "$$product"] },
                                { $eq: ['$documentStatus', "$documentStatus"] }
                            ]
                        }
                    }
                },
                {
                    $project: {
                        _id:0,
                        store: 1,
                        stock: 1
                    }
                }
            ],
            as: "stock"
        },
    }

    const lookupFavourite = {
        $lookup: {
          from: 'cln_favourites',
          let: { userId: { $cond: { if: { $eq: [userId , ''] }, then: new Types.ObjectId(), else: { $toObjectId: userId } } }, productId:"$_id", documentStatus: true, isFavourite: true },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    {
                      $eq: ['$user', '$$userId'],
                    },
                    {
                      $eq: ['$product', '$$productId'],
                    },
                    {
                      $eq: ['$documentStatus', '$$documentStatus'],
                    },
                    {
                        $eq: ['$isFavourite', '$$isFavourite'],
                    }
                  ],
                },
              },
            },
          ],
          as: 'favouriteDetails',
        },
      };
  
      const addFavField = {
        $addFields: {
          isFavourite: { $cond: { if: { $gt: [{ $size: '$favouriteDetails' }, 0] }, then: true, else: false } },
        },
      };

    let project = {
        $project: {
            _id: 1,
            sku: 1,
            name: 1,
            description: 1,
            category: 1,
            thumbnail: 1,
            images: 1,
            videoLink: 1,
            unit: 1,
            quantity: 1,
            mrp: 1,
            sellingPrice: 1,
            discountPercentage: 1,
            archived: 1,
            hasSubProducts: 1,
            subProducts: 1,
            rating: 1,
            ratingCount: 1,
            reviewCount: 1,
            express: 1,
            createdAt: 1,
            isFavourite: 1,
            stock: 1
        }
    }

    const addField = {
        $addFields: {
            stock: { $cond: { if: { $gt: [{ $size: '$stock' }, 0] }, then: { $first: "$stock" }, else: null } },
        },
      };

    const products = await PRODUCT.aggregate([
        { $match: findQuery },
        lookupFavourite,
        addFavField,
        lookUpStock,
        addField,
        project,
        { $skip: skip },
        { $limit: limit }
    ])

    if (count > (skip + limit)) {
        hasNext = true
    }
    return { products, count, hasNext };
};


export default {
    createProduct,
    saveSubProductId,
    createNewSubProduct,
    getProductsForUser,
    getProductById,
    getFavouriteProducts,
    getSubscriptionProductsForUser,
    getExpressProductsForUser
}