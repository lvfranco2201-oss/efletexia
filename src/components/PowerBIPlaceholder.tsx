const PowerBIPlaceholder = () => {
  return (
    <div className="w-full rounded-2xl overflow-hidden relative bg-surface" style={{ height: '541.25px' }}>
      {/* Shimmer de carga visible hasta que cargue el iframe */}
      <div className="absolute inset-0 shimmer rounded-2xl z-0" />

      {/* iframe real de Power BI — CoberturaMastersv2.2 */}
      <iframe
        title="CoberturaMastersv2.2"
        src="https://app.powerbi.com/reportEmbed?reportId=002ece56-d281-4905-ae0d-c76c589badeb&autoAuth=true&ctid=24b7ead2-1326-4166-90f9-1e49a5f4d4ff"
        width="100%"
        height="100%"
        frameBorder="0"
        allowFullScreen
        className="relative z-10 rounded-2xl w-full h-full"
        style={{ minHeight: '541.25px' }}
      />
    </div>
  );
};

export default PowerBIPlaceholder;
