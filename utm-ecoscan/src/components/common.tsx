import { Button } from "@mui/material";

interface PrimaryButtonProps {
  text: string;
  onClick: () => void;
}

const primaryButton=({ text, onClick }: PrimaryButtonProps) => {
  return (
    <Button 
        type="submit"
        className="button-registerLogin"
        onClick={onClick} >
        {text}
    </Button>
  );
};

export default primaryButton;   