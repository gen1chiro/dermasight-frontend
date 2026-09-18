import ImageUploadForm from "@/components/forms/image-upload-form";

const Page = () => {
  return (
    <main className="w-11/12 max-w-2xl flex flex-col items-start justify-center py-8">
      <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl mb-4">Let’s Take a Look at Your Skin</h1>
      <ImageUploadForm />
    </main>
  );
};

export default Page;