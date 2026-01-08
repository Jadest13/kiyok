import { useParams, useNavigate } from 'react-router-dom';

export const ChecklistDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Checklist Detail</h1>
      <p>Viewing details for checklist ID: {id}</p>
      {/* Placeholder for checklist items */}
      <ul>
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
      </ul>
      <button 
        onClick={() => navigate('/')}
        style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}
      >
        Back to List
      </button>
    </div>
  );
};
