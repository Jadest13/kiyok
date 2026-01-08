interface LayoutProps {
  children?: React.ReactNode;
  className?: string;
}

const Mainlayout = ({ children }: LayoutProps) => {
  return (
    <div style={{
      fontFamily: '"Noto Sans", Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
    }}>
      {children}
    </div>
  );
};

export default Mainlayout;
