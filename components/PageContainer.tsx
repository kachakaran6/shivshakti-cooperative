type PageContainerProps = {
  title: string;
  children: React.ReactNode;
};

export default function PageContainer({ title, children }: PageContainerProps) {
  return (
    <div className="w-full">
      <h1 className="text-2xl font-bold mb-6">{title}</h1>

      {children}
    </div>
  );
}
