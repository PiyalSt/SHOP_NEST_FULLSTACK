// label + input + error মেসেজ, এই তিনটা একসাথে বারবার লাগে, তাই আলাদা কম্পোনেন্ট
const FormField = ({ label, htmlFor, error, children }) => {
  return (
    <div className='space-y-1'>
      <label htmlFor={htmlFor} className='text-sm font-medium text-text-primary'>
        {label}
      </label>
      {children}
      {error && <p className='text-xs text-red-600'>{error}</p>}
    </div>
  );
};

export default FormField;