import React, { useState } from 'react';

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const navigateMonth = (direction) => {
    setCurrentDate(new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + direction,
      1
    ));
  };

  const renderCalendarDays = () => {
    const days = [];
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = new Date().toDateString() === 
        new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();
      
      days.push(
        <div 
          key={day} 
          className={`calendar-day ${isToday ? 'today' : ''}`}
        >
          {day}
        </div>
      );
    }

    return days;
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <header style={{ 
        background: '#fff', 
        padding: '20px 30px',
        borderBottom: '1px solid #e5e7eb',
      }}>
        <h1 style={{ margin: 0, fontSize: 24, color: '#1f2937' }}>Calendar</h1>
        <p style={{ margin: '4px 0 0 0', color: '#6b7280', fontSize: 14 }}>Schedule and manage events</p>
      </header>

      <div style={{ padding: 30, flex: 1, overflow: 'auto', display: 'flex', justifyContent: 'center' }}>
        <div style={{ 
          background: '#fff',
          borderRadius: 12,
          padding: 30,
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          maxWidth: 800,
          width: '100%'
        }}>
          {/* Calendar Header */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: 20 
          }}>
            <button 
              onClick={() => navigateMonth(-1)}
              style={{
                padding: '8px 16px',
                border: '1px solid #d1d5db',
                borderRadius: 6,
                background: '#fff',
                cursor: 'pointer'
              }}
            >
              Previous
            </button>
            
            <h2 style={{ margin: 0, color: '#1f2937' }}>
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            
            <button 
              onClick={() => navigateMonth(1)}
              style={{
                padding: '8px 16px',
                border: '1px solid #d1d5db',
                borderRadius: 6,
                background: '#fff',
                cursor: 'pointer'
              }}
            >
              Next
            </button>
          </div>

          {/* Day Headers */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: 8,
            marginBottom: 10
          }}>
            {dayNames.map(day => (
              <div key={day} style={{ 
                textAlign: 'center', 
                fontWeight: 'bold', 
                color: '#374151',
                padding: '10px 0'
              }}>
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: 8
          }}>
            {renderCalendarDays()}
          </div>

          <style jsx>{`
            .calendar-day {
              padding: 15px 0;
              text-align: center;
              border-radius: 8px;
              cursor: pointer;
              transition: background-color 0.2s;
            }
            
            .calendar-day:hover {
              background-color: #f3f4f6;
            }
            
            .calendar-day.today {
              background-color: #3b82f6;
              color: white;
            }
            
            .calendar-day.empty {
              background-color: transparent;
              cursor: default;
            }
          `}</style>
        </div>
      </div>
    </div>
  );
}