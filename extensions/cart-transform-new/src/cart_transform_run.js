// @ts-check
 
/**
 * @typedef {import("../generated/api").CartTransformRunInput} CartTransformRunInput
 * @typedef {import("../generated/api").CartTransformRunResult} CartTransformRunResult
 */
 
/**
 * @type {CartTransformRunResult}
 */
const NO_CHANGES = {
  operations: [],
};
 
/**
 * @param {CartTransformRunInput} input
 * @returns {CartTransformRunResult}
 */
export function cartTransformRun(input) {
  try {
    const cartLines = input.cart.lines;
// phycl
    const burgerLine = cartLines.find(line =>
      line.merchandise.__typename === "ProductVariant" &&
      line.merchandise.id === "gid://shopify/ProductVariant/43575925080199"
    );
// Not a physical product
    const friesLine = cartLines.find(line =>
      line.merchandise.__typename === "ProductVariant" &&
      line.merchandise.id === "gid://shopify/ProductVariant/43575959945351"
    );
 
    const subProduct = cartLines.find(line =>
      line.merchandise.__typename === "ProductVariant" &&
      line.merchandise.id === "gid://shopify/ProductVariant/43575991304327"
    );
 
    if (burgerLine && friesLine && subProduct) {
      return {
        operations: [
          {
            linesMerge: {
              parentVariantId : "gid://shopify/ProductVariant/43464214446215",
              cartLines: [
                { cartLineId: burgerLine.id,
                  quantity:burgerLine.quantity
                 },
                { cartLineId: friesLine.id,
                  quantity:friesLine.quantity
                 },
                 { cartLineId: subProduct.id,
                  quantity:subProduct.quantity
                 }
              ],
              title: "Burger Combo",
            }
          }
        ]
      };
    }
 
    return NO_CHANGES;
  } catch (error) { 
    console.error("Error in merge function:", error);
    return NO_CHANGES;
  }
};


// npm run typegen
// read_products,write_cart_transforms,write_products

// query {
//   shopifyFunctions(first: 25) {
//     nodes {
//       app {
//         title
//       }
//       apiType
//       title
//       id
//     }
//   }
// }



// mutation {
//   cartTransformCreate(functionId: "019b0312-e192-753e-8b99-4edf8820afbf") {
//     cartTransform {
//       id
//       functionId
//     }
//     userErrors {
//       field
//       message
//     }
//   }
// }


// 