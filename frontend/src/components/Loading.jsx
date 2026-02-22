import { Loader } from "lucide-react";

const Loading = () => {
  return (
    <div className="absolute inset-0 flex justify-center items-center">
      <Loader className="animate-spin" size={40} />
    </div>
  );
};

export default Loading;
