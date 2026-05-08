function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <button className={`btn btn-${variant} ${className}`} type={type} {...props}>
      {children}
    </button>
  );
}

export default Button;
