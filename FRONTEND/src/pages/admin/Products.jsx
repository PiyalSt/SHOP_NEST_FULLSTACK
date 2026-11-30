import { useState, useEffect } from "react";

const Products = () => {
  // component এর ভেতরে
  const [images, setImages] = useState([]); // [{ file, preview }]

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    const newImages = files
      .filter(
        (file) =>
          file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024,
      )
      .map((file) => ({
        file,
        preview: URL.createObjectURL(file),
      }));

    // সর্বোচ্চ ৪টা ছবি
    setImages((prev) => [...prev, ...newImages].slice(0, 4));

    // একই ছবি আবার সিলেক্ট করা যাবে
    e.target.value = "";
  };

  const handleRemoveImage = (index) => {
    setImages((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  // component বন্ধ হলে memory পরিষ্কার করার জন্য
  useEffect(() => {
    return () => images.forEach((img) => URL.revokeObjectURL(img.preview));
  }, []);
  return (
    <div className="w-full h-screen overflow-scroll">
      <div className="w-full flex items-end justify-between py-8 px-10">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">
            Add New Product
          </h2>
          <p className="text-sm text-text-secondary">
            Fill in the details below to create a product
          </p>
        </div>
        <div className="space-x-4">
          <button className="py-2 px-4 bg-white border-2 border-border text-sm text-text-primary rounded-md active:scale-95 transition-all cursor-pointer">
            Cancel
          </button>
          <button className="py-2 px-4 bg-brand-primary border-2 border-border text-sm text-white rounded-md active:scale-95 transition-all cursor-pointer">
            Publish Product
          </button>
        </div>
      </div>

      <div className="w-full flex justify-between px-10 gap-10">
        <div className="w-3/4 space-y-4 border-2 border-border py-4 px-6">
          <h2 className="text-xl font-semibold text-text-primary">
            Basic Information
          </h2>
          <div className="space-y-1">
            <h4 className="text-sm text-text-primary font-medium">
              Product name
            </h4>
            <input
              className="w-full text-sm text-text-primary py-2 px-4 border-2 border-border rounded-md outline-brand-secondary"
              type="text"
              placeholder="e.g. Wireless Headphones"
            />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm text-text-primary font-medium">
              Description
            </h4>
            <textarea
              className="w-full text-sm text-text-primary py-2 px-4 border-2 border-border rounded-md outline-brand-secondary"
              type="text"
              placeholder="e.g. Wireless Headphones"
            />
          </div>
        </div>
        <div className="w-1/4 border-2 border-border py-4 px-6 rounded-md shadow bg-white space-y-2">
          <h2 className="text-base font-medium text-text-primary">
            Product Images
          </h2>
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleImageChange({ target: { files: e.dataTransfer.files } });
            }}
            className="w-full flex text-center justify-center flex-col gap-4 border-2 border-dashed border-border py-6"
          >
            <div>
              <h4 className="text-sm text-text-primary font-medium">
                Drag & drop images here
              </h4>
              <p className="text-xs font-semibold text-text-secondary">
                PNG, JPG up to 5 MB
              </p>
            </div>
            <div>
              <input
                className="hidden"
                type="file"
                id="file"
                accept="image/png, image/jpeg"
                multiple
                onChange={handleImageChange}
              />
              <label
                htmlFor="file"
                className="py-2 px-4 rounded-md border-2 border-border text-sm font-medium text-text-primary cursor-pointer active:scale-95 transition-all"
              >
                Browse Files
              </label>
            </div>
          </div>
          <div className="w-full flex items-center gap-4">
            <div className="w-full flex items-center gap-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="relative w-14 h-14 rounded-md bg-gray-200/80 overflow-hidden"
                >
                  {images[i] && (
                    <>
                      <img
                        src={images[i].preview}
                        alt={`product-${i}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(i)}
                        className="absolute top-0 right-0 w-5 h-5 text-xs bg-black/60 text-white rounded-bl-md cursor-pointer"
                      >
                        ×
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="py-8 px-10 space-y-4">
        <div className="space-y-1 border-border border-2 py-4 px-6">
          <h4 className="text-sm text-text-primary font-medium">Pricing</h4>
          <input
            className="w-full text-sm text-text-primary py-2 px-4 border-2 border-border rounded-md outline-brand-secondary"
            type="text"
            placeholder="e.g. Wireless Headphones"
          />
        </div>
        <div className="space-y-1 border-border border-2 py-4 px-6 flex gap-4 justify-between">
          <div className="w-full space-y-1">
            <h4 className="text-sm text-text-primary font-medium">Inventory</h4>
            <input
              className="w-full text-sm text-text-primary py-2 px-4 border-2 border-border rounded-md outline-brand-secondary"
              type="text"
              placeholder="e.g. Wireless Headphones"
            />
          </div>
          <div className="w-full space-y-1">
            <h4 className="text-sm text-text-primary font-medium">
              Stock quantity
            </h4>
            <input
              className="w-full text-sm text-text-primary py-2 px-4 border-2 border-border rounded-md outline-brand-secondary"
              type="text"
              placeholder="e.g. Wireless Headphones"
            />
          </div>
        </div>
        <div className="space-y-1 border-border border-2 py-4 px-6">
          <h4 className="text-sm text-text-primary font-medium">Variants</h4>
          <p className="text-sm text-text-secondary">
            Add options like color or size. Each combination becomes a variant.
          </p>

          <div className="space-y-4">
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-text-primary">Color</h4>
              <div>
                <button className="py-2 px-4 rounded-md border-2 border-border text-sm text-text-secondary cursor-pointer active:scale-95 transition-all">
                  + Add
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-text-primary">Size</h4>
              <div>
                <button className="py-2 px-4 rounded-md border-2 border-border text-sm text-text-secondary cursor-pointer active:scale-95 transition-all">
                  + Add
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="py-10"></div>
      </div>
    </div>
  );
};

export default Products;
