const CompanyMarquee = () => {
  const companies = [
    { name: 'ETON', subtitle: 'SOLUTIONS' },
    { name: 'KIMIRICA', subtitle: 'THOUGHTFUL SELF-CARE' },
    { name: 'INDIUM', subtitle: '' },
    { name: 'Choice', subtitle: 'The Joy of Earning' },
    { name: 'Star', subtitle: '' }
  ];

  return (
    <div className="w-full overflow-hidden bg-background border-t border-border/50">
      <div className="flex whitespace-nowrap marquee">
       
        {[...companies, ...companies].map((company, index) => (
          <div key={index} className="flex items-center mx-8 py-4">
            <div className="text-center">
              <div className="text-lg font-bold text-foreground">
                {company.name}
              </div>
              {company.subtitle && (
                <div className="text-xs text-muted-foreground uppercase tracking-wide">
                  {company.subtitle}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyMarquee;