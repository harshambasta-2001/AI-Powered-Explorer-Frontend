import SearchForm from "../components/SearchForm";
import ImageForm from "../components/ImageForm";

export default function Dashboard() {
  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-semibold">AI Content Explorer</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SearchForm />
        <ImageForm />
      </div>
    </div>
  );
}
