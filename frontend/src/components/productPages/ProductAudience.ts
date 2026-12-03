export type ProductAudience = "men" | "women";

export interface Product {
  id: string;
  name: string;
  gender: ProductAudience;
  price: number;
  variants?: Array<{ images?: string[] }>;
}

const PRODUCTS_URL = "/data/products.json";

function isProduct(value: unknown): value is Product {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value) ||
    !("id" in value) ||
    typeof value.id !== "string" ||
    !("name" in value) ||
    typeof value.name !== "string" ||
    !("gender" in value) ||
    (value.gender !== "men" && value.gender !== "women") ||
    !("price" in value) ||
    typeof value.price !== "number"
  ) {
    return false;
  }

  if ("variants" in value && value.variants !== undefined) {
    return (
      Array.isArray(value.variants) &&
      value.variants.every(
        (variant: unknown) =>
          typeof variant === "object" &&
          variant !== null &&
          (!("images" in variant) ||
            variant.images === undefined ||
            (Array.isArray(variant.images) &&
              variant.images.every((image: unknown) => typeof image === "string"))),
      )
    );
  }

  return true;
}

export class ProductAudiencePager {
  private readonly reader: ReadableStreamDefaultReader<Uint8Array>;
  private readonly decoder = new TextDecoder();
  private chunk = "";
  private cursor = 0;
  private state: "array" | "value" | "comma-or-end" | "done" = "array";
  private objectBuffer = "";
  private objectDepth = 0;
  private inString = false;
  private escaped = false;
  private sourceEnded = false;

  constructor(stream: ReadableStream<Uint8Array>) {
    this.reader = stream.getReader();
  }

  async readNextPage(audience: ProductAudience, pageSize: number): Promise<Product[]> {
    const products: Product[] = [];

    while (products.length < pageSize) {
      const product = await this.readNextProduct();
      if (product === null) {
        break;
      }
      if (product.gender === audience) {
        products.push(product);
      }
    }

    return products;
  }

  cancel(): void {
    void this.reader.cancel();
  }

  private async readNextProduct(): Promise<Product | null> {
    while (true) {
      if (this.cursor >= this.chunk.length) {
        if (this.sourceEnded) {
          if (this.state !== "done") {
            throw new SyntaxError("Product data ended before the JSON array was complete.");
          }
          return null;
        }

        const { done, value } = await this.reader.read();
        this.sourceEnded = done;
        this.chunk = done
          ? this.decoder.decode()
          : this.decoder.decode(value, { stream: true });
        this.cursor = 0;

        if (this.chunk.length === 0) {
          continue;
        }
      }

      const character = this.chunk[this.cursor];
      this.cursor += 1;

      if (this.objectBuffer) {
        this.objectBuffer += character;
        if (this.inString) {
          if (this.escaped) {
            this.escaped = false;
          } else if (character === "\\") {
            this.escaped = true;
          } else if (character === '"') {
            this.inString = false;
          }
        } else if (character === '"') {
          this.inString = true;
        } else if (character === "{") {
          this.objectDepth += 1;
        } else if (character === "}") {
          this.objectDepth -= 1;
          if (this.objectDepth === 0) {
            const value: unknown = JSON.parse(this.objectBuffer);
            this.objectBuffer = "";
            this.state = "comma-or-end";
            if (!isProduct(value)) {
              throw new TypeError("Product data contains an invalid product.");
            }
            return value;
          }
        }
        continue;
      }

      if (this.state === "array") {
        if (/\s/.test(character)) {
          continue;
        }
        if (character !== "[") {
          throw new SyntaxError("Product data must be a JSON array.");
        }
        this.state = "value";
        continue;
      }

      if (this.state === "value") {
        if (/\s/.test(character)) {
          continue;
        }
        if (character === "]" && this.objectDepth === 0) {
          this.state = "done";
          continue;
        }
        if (character !== "{") {
          throw new SyntaxError("Product data contains an invalid array item.");
        }
        this.objectBuffer = character;
        this.objectDepth = 1;
        continue;
      }

      if (this.state === "comma-or-end") {
        if (/\s/.test(character)) {
          continue;
        }
        if (character === ",") {
          this.state = "value";
        } else if (character === "]") {
          this.state = "done";
        } else {
          throw new SyntaxError("Product data contains an invalid array separator.");
        }
        continue;
      }

      if (!/\s/.test(character)) {
        throw new SyntaxError("Unexpected content after the product array.");
      }
    }
  }
}

export async function loadProductsByAudience(
  signal: AbortSignal,
): Promise<ProductAudiencePager> {
  const response = await fetch(PRODUCTS_URL, { signal });

  if (!response.ok) {
    throw new Error(`Failed to load products: ${response.status} ${response.statusText}`);
  }
  if (!response.body) {
    throw new Error("The browser does not support streaming product data.");
  }

  return new ProductAudiencePager(response.body);
}
