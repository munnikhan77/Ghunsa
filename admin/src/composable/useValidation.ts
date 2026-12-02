export default function useValidation() {
  const isRequired = (val: any): boolean | string => {
    return !!val || "";
  };
  return {
    isRequired,
  };
}
