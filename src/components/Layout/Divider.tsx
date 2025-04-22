import Heart from "@/components/Heart";

export default function Divider() {
  return (
    <div className="relative my-12 py-6">
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-11/12 border-t border-red-200" />
      </div>
      <div className="relative flex justify-center">
        <span className="rounded-full border-1 border-red-200 bg-red-100 p-2">
          <Heart />
        </span>
      </div>
    </div>
  );
}
