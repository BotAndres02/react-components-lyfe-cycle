type Colors = {
  bgColor?: string;
  borderColor?: string;
  textColor?: string;
};

export interface DataProps {
  id: number;
  title: string;
  text: string;
  colors: Colors;
}

export const BrotherComponent = ({ data }: { data: DataProps[] }) => {
  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      {data.map((item) => (
        <div
          key={item.id}
          className={`${item.colors.bgColor} ${item.colors.borderColor} border rounded p-4`}
        >
          <h4 className={`${item.colors.textColor} font-semibold mb-2`}>
            {item.title}
          </h4>
          <p className={`text-sm ${item.colors.textColor}`}>{item.text}</p>
        </div>
      ))}
    </div>
  );
};
