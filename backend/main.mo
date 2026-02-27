import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Runtime "mo:core/Runtime";

actor {
  include MixinStorage();

  // Sports and Fitness specific product type
  type Product = {
    id : Text;
    name : Text;
    category : Text; // Now expects categories like "Training Equipment", "Apparel", etc.
    description : Text;
    keyBenefits : [Text];
    price : Nat;
    discountBadge : ?Text; // e.g. "Kylo's Special 15% Off"
    rating : Nat8;
    reviewCount : Nat;
    affiliateUrl : Text;
    image : Storage.ExternalBlob;
  };

  type BlogArticle = {
    id : Text;
    title : Text;
    excerpt : Text;
    content : Text;
    author : Text;
    date : Text;
    image : Storage.ExternalBlob;
  };

  let products = Map.empty<Text, Product>();
  let blogArticles = Map.empty<Text, BlogArticle>();

  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (products.containsKey(product.id)) {
      Runtime.trap("Product with this ID already exists");
    };
    products.add(product.id, product);
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not products.containsKey(product.id)) {
      Runtime.trap("Product not found");
    };
    products.add(product.id, product);
  };

  public shared ({ caller }) func deleteProduct(productId : Text) : async () {
    if (not products.containsKey(productId)) {
      Runtime.trap("Product not found");
    };
    products.remove(productId);
  };

  public shared ({ caller }) func addArticle(article : BlogArticle) : async () {
    if (blogArticles.containsKey(article.id)) {
      Runtime.trap("Article with this ID already exists");
    };
    blogArticles.add(article.id, article);
  };

  public query ({ caller }) func getProduct(id : Text) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getArticle(id : Text) : async BlogArticle {
    switch (blogArticles.get(id)) {
      case (null) { Runtime.trap("Article not found") };
      case (?article) { article };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getAllArticles() : async [BlogArticle] {
    blogArticles.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    let filtered = List.empty<Product>();
    products.values().toArray().forEach(func(p) {
      if (p.category == category) {
        filtered.add(p);
      };
    });
    filtered.toArray();
  };
};
