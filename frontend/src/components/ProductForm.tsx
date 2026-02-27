import { useState, useEffect } from "react";
import { Product } from "@/backend";
import { ExternalBlob } from "@/backend";
import { useAddProduct, useUpdateProduct } from "@/hooks/useQueries";
import { Plus, Minus, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface ProductFormProps {
  mode: "add" | "edit";
  initialProduct?: Product;
  onSuccess?: () => void;
}

const FITNESS_CATEGORIES = [
  "Training Equipment",
  "Apparel",
  "Supplements",
  "Nutrition",
  "Recovery",
  "Cardio",
  "Strength",
  "Flexibility",
  "Accessories",
];

const emptyForm = {
  id: "",
  name: "",
  category: "Training Equipment",
  price: "",
  rating: "5",
  reviewCount: "0",
  discountBadge: "",
  affiliateUrl: "",
  imageUrl: "",
  description: "",
  keyBenefits: [""],
};

export default function ProductForm({ mode, initialProduct, onSuccess }: ProductFormProps) {
  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();

  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (mode === "edit" && initialProduct) {
      setForm({
        id: initialProduct.id,
        name: initialProduct.name,
        category: initialProduct.category,
        price: String(Number(initialProduct.price)),
        rating: String(initialProduct.rating),
        reviewCount: String(Number(initialProduct.reviewCount)),
        discountBadge: initialProduct.discountBadge ?? "",
        affiliateUrl: initialProduct.affiliateUrl,
        imageUrl: initialProduct.image.getDirectURL(),
        description: initialProduct.description,
        keyBenefits: initialProduct.keyBenefits.length > 0 ? initialProduct.keyBenefits : [""],
      });
    } else if (mode === "add") {
      setForm(emptyForm);
    }
  }, [mode, initialProduct]);

  const mutation = mode === "add" ? addProduct : updateProduct;
  const isLoading = mutation.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setErrorMsg("");

    try {
      const product: Product = {
        id: form.id.trim(),
        name: form.name.trim(),
        category: form.category,
        price: BigInt(Math.round(parseFloat(form.price) * 100)),
        rating: parseInt(form.rating) as any,
        reviewCount: BigInt(parseInt(form.reviewCount)),
        discountBadge: form.discountBadge.trim() || undefined,
        affiliateUrl: form.affiliateUrl.trim(),
        image: ExternalBlob.fromURL(form.imageUrl.trim()),
        description: form.description.trim(),
        keyBenefits: form.keyBenefits.filter((b) => b.trim() !== ""),
      };

      await mutation.mutateAsync(product);
      setStatus("success");
      if (mode === "add") setForm(emptyForm);
      onSuccess?.();
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err?.message ?? "An error occurred. Please try again.");
    }
  };

  const updateBenefit = (index: number, value: string) => {
    const updated = [...form.keyBenefits];
    updated[index] = value;
    setForm({ ...form, keyBenefits: updated });
  };

  const addBenefit = () => setForm({ ...form, keyBenefits: [...form.keyBenefits, ""] });
  const removeBenefit = (index: number) => {
    if (form.keyBenefits.length <= 1) return;
    setForm({ ...form, keyBenefits: form.keyBenefits.filter((_, i) => i !== index) });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* ID */}
        <div className="space-y-1.5">
          <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
            Product ID *
          </Label>
          <Input
            value={form.id}
            onChange={(e) => setForm({ ...form, id: e.target.value })}
            placeholder="unique-product-id"
            required
            disabled={mode === "edit"}
            className="font-body text-sm border-tribe-light-gray focus:border-tribe-orange"
          />
        </div>

        {/* Name */}
        <div className="space-y-1.5">
          <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
            Product Name *
          </Label>
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Pro Resistance Bands Set"
            required
            className="font-body text-sm border-tribe-light-gray focus:border-tribe-orange"
          />
        </div>

        {/* Category */}
        <div className="space-y-1.5">
          <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
            Category *
          </Label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
            className="w-full h-10 px-3 py-2 font-body text-sm border border-tribe-light-gray bg-white text-tribe-black focus:outline-none focus:border-tribe-orange transition-colors"
          >
            {FITNESS_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Price */}
        <div className="space-y-1.5">
          <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
            Price (USD) *
          </Label>
          <Input
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            placeholder="29.99"
            required
            className="font-body text-sm border-tribe-light-gray focus:border-tribe-orange"
          />
        </div>

        {/* Rating */}
        <div className="space-y-1.5">
          <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
            Rating (1–5) *
          </Label>
          <Input
            type="number"
            min="1"
            max="5"
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: e.target.value })}
            required
            className="font-body text-sm border-tribe-light-gray focus:border-tribe-orange"
          />
        </div>

        {/* Review Count */}
        <div className="space-y-1.5">
          <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
            Review Count
          </Label>
          <Input
            type="number"
            min="0"
            value={form.reviewCount}
            onChange={(e) => setForm({ ...form, reviewCount: e.target.value })}
            className="font-body text-sm border-tribe-light-gray focus:border-tribe-orange"
          />
        </div>

        {/* Discount Badge */}
        <div className="space-y-1.5">
          <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
            Discount Badge
          </Label>
          <Input
            value={form.discountBadge}
            onChange={(e) => setForm({ ...form, discountBadge: e.target.value })}
            placeholder="e.g. 15% Off"
            className="font-body text-sm border-tribe-light-gray focus:border-tribe-orange"
          />
        </div>

        {/* Affiliate URL */}
        <div className="space-y-1.5">
          <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
            Affiliate URL *
          </Label>
          <Input
            type="url"
            value={form.affiliateUrl}
            onChange={(e) => setForm({ ...form, affiliateUrl: e.target.value })}
            placeholder="https://..."
            required
            className="font-body text-sm border-tribe-light-gray focus:border-tribe-orange"
          />
        </div>
      </div>

      {/* Image URL */}
      <div className="space-y-1.5">
        <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
          Image URL *
        </Label>
        <Input
          type="url"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          placeholder="https://..."
          required
          className="font-body text-sm border-tribe-light-gray focus:border-tribe-orange"
        />
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
          Description *
        </Label>
        <Textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Product description..."
          rows={3}
          required
          className="font-body text-sm border-tribe-light-gray focus:border-tribe-orange resize-none"
        />
      </div>

      {/* Key Benefits */}
      <div className="space-y-2">
        <Label className="font-condensed text-xs tracking-tribe uppercase text-tribe-dark-gray">
          Key Benefits
        </Label>
        {form.keyBenefits.map((benefit, index) => (
          <div key={index} className="flex items-center gap-2">
            <Input
              value={benefit}
              onChange={(e) => updateBenefit(index, e.target.value)}
              placeholder={`Benefit ${index + 1}`}
              className="font-body text-sm border-tribe-light-gray focus:border-tribe-orange"
            />
            <button
              type="button"
              onClick={() => removeBenefit(index)}
              disabled={form.keyBenefits.length <= 1}
              className="p-2 text-tribe-mid-gray hover:text-destructive disabled:opacity-30 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addBenefit}
          className="flex items-center gap-1.5 text-tribe-orange font-condensed text-xs font-semibold tracking-tribe uppercase hover:text-tribe-orange-dark transition-colors"
        >
          <Plus className="w-3 h-3" />
          Add Benefit
        </button>
      </div>

      {/* Status Messages */}
      {status === "success" && (
        <div className="flex items-center gap-2 p-3 bg-success/10 border border-success/30 text-success">
          <CheckCircle className="w-4 h-4 flex-shrink-0" />
          <span className="font-condensed text-sm tracking-wide">
            Product {mode === "add" ? "added" : "updated"} successfully!
          </span>
        </div>
      )}
      {status === "error" && (
        <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/30 text-destructive">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span className="font-condensed text-sm tracking-wide">{errorMsg}</span>
        </div>
      )}

      {/* Submit */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-tribe-orange hover:bg-tribe-orange-dark text-white font-condensed font-semibold text-sm tracking-tribe uppercase transition-colors duration-200 rounded-none"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            {mode === "add" ? "Adding..." : "Updating..."}
          </span>
        ) : (
          mode === "add" ? "Add Product" : "Update Product"
        )}
      </Button>
    </form>
  );
}
