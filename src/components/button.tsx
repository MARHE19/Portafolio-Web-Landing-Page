interface Props {
  text: string;
  styles?: string;
  onClick?: () => void; 
}

export const Button = ({ text, styles = '', onClick }: Props) => {
  return (
    <button
      onClick={onClick} 
      className={`bg-gradient-to-r from-purple-600 to-purple-900 
      text-white h-12 px-6 rounded-3xl 
      hover:from-purple-500 hover:to-purple-800 
      transition-all duration-300 shadow-md hover:shadow-lg 
      cursor-pointer ${styles}`}
    >
      {text}
    </button>
  );
};