#!/usr/bin/env python3
"""
CIVIX Portal - Alert System Backend
SMS and Email notification system using Twilio
"""

import os
import json
import datetime
from typing import Dict, List, Optional
from twilio.rest import Client

# Environment variables for Twilio
TWILIO_ACCOUNT_SID = os.environ.get("TWILIO_ACCOUNT_SID")
TWILIO_AUTH_TOKEN = os.environ.get("TWILIO_AUTH_TOKEN")
TWILIO_PHONE_NUMBER = os.environ.get("TWILIO_PHONE_NUMBER")

class AlertSystem:
    def __init__(self):
        """Initialize the alert system with Twilio client."""
        if TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN:
            self.twilio_client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
        else:
            self.twilio_client = None
            print("Warning: Twilio credentials not configured")
        
        # Alert storage (in production, this would be a database)
        self.alert_subscriptions = []
        self.alert_history = []
        
        # Market data simulation
        self.market_data = {
            'citrus': {'current_price': 25.50, 'trend': 'rising'},
            'sugarcane': {'current_price': 18.20, 'trend': 'stable'},
            'electronics': {'current_price': 450.00, 'trend': 'falling'}
        }
        
        # Deadline data simulation
        self.upcoming_deadlines = [
            {
                'type': 'scholarship',
                'title': 'University Merit Scholarship',
                'deadline': '2000-01-15',
                'days_remaining': 30
            },
            {
                'type': 'tax',
                'title': 'Annual Income Tax Filing',
                'deadline': '2000-04-15',
                'days_remaining': 120
            }
        ]

    def create_price_alert(self, user_contact: Dict, product: str, threshold: float, 
                          direction: str, alert_methods: List[str]) -> Dict:
        """Create a new price alert subscription."""
        alert_id = f"alert_price_{len(self.alert_subscriptions) + 1:03d}"
        
        alert = {
            'id': alert_id,
            'type': 'price',
            'user_contact': user_contact,
            'product': product,
            'threshold': threshold,
            'direction': direction,  # 'above' or 'below'
            'methods': alert_methods,  # ['email', 'sms', 'portal']
            'status': 'active',
            'created_at': datetime.datetime.now().isoformat(),
            'triggered_count': 0,
            'last_triggered': None
        }
        
        self.alert_subscriptions.append(alert)
        
        return {
            'success': True,
            'alert_id': alert_id,
            'message': f'Price alert created for {product} {direction} ${threshold}'
        }

    def create_deadline_alert(self, user_contact: Dict, deadline_type: str, 
                            advance_days: int, alert_methods: List[str]) -> Dict:
        """Create a new deadline alert subscription."""
        alert_id = f"alert_deadline_{len(self.alert_subscriptions) + 1:03d}"
        
        alert = {
            'id': alert_id,
            'type': 'deadline',
            'user_contact': user_contact,
            'deadline_type': deadline_type,
            'advance_days': advance_days,
            'methods': alert_methods,
            'status': 'active',
            'created_at': datetime.datetime.now().isoformat(),
            'triggered_count': 0,
            'last_triggered': None
        }
        
        self.alert_subscriptions.append(alert)
        
        return {
            'success': True,
            'alert_id': alert_id,
            'message': f'Deadline alert created for {deadline_type} ({advance_days} days advance)'
        }

    def send_sms_alert(self, phone_number: str, message: str) -> Dict:
        """Send SMS alert using Twilio."""
        if not self.twilio_client:
            return {
                'success': False,
                'error': 'Twilio not configured. Please set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER'
            }
        
        try:
            message_obj = self.twilio_client.messages.create(
                body=message,
                from_=TWILIO_PHONE_NUMBER,
                to=phone_number
            )
            
            return {
                'success': True,
                'message_sid': message_obj.sid,
                'status': message_obj.status
            }
            
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }

    def send_email_alert(self, email: str, subject: str, message: str) -> Dict:
        """Send email alert (simulated - in production would use email service)."""
        # In a real implementation, this would use an email service like SendGrid, SES, etc.
        print(f"EMAIL ALERT SENT:")
        print(f"To: {email}")
        print(f"Subject: {subject}")
        print(f"Message: {message}")
        print("---")
        
        return {
            'success': True,
            'message': f'Email sent to {email}'
        }

    def check_price_alerts(self) -> List[Dict]:
        """Check if any price alerts should be triggered."""
        triggered_alerts = []
        
        for alert in self.alert_subscriptions:
            if alert['type'] != 'price' or alert['status'] != 'active':
                continue
            
            product = alert['product']
            threshold = alert['threshold']
            direction = alert['direction']
            
            if product in self.market_data:
                current_price = self.market_data[product]['current_price']
                
                should_trigger = False
                if direction == 'above' and current_price >= threshold:
                    should_trigger = True
                elif direction == 'below' and current_price <= threshold:
                    should_trigger = True
                
                if should_trigger:
                    self.trigger_alert(alert, current_price)
                    triggered_alerts.append(alert)
        
        return triggered_alerts

    def check_deadline_alerts(self) -> List[Dict]:
        """Check if any deadline alerts should be triggered."""
        triggered_alerts = []
        
        for alert in self.alert_subscriptions:
            if alert['type'] != 'deadline' or alert['status'] != 'active':
                continue
            
            deadline_type = alert['deadline_type']
            advance_days = alert['advance_days']
            
            # Check upcoming deadlines
            for deadline in self.upcoming_deadlines:
                if deadline['type'] == deadline_type:
                    days_remaining = deadline['days_remaining']
                    
                    if days_remaining <= advance_days:
                        self.trigger_deadline_alert(alert, deadline)
                        triggered_alerts.append(alert)
        
        return triggered_alerts

    def trigger_alert(self, alert: Dict, current_price: float) -> None:
        """Trigger a price alert by sending notifications."""
        product = alert['product']
        threshold = alert['threshold']
        direction = alert['direction']
        
        message = f"CIVIX Price Alert: {product.title()} is now ${current_price:.2f} ({direction} your threshold of ${threshold:.2f})"
        subject = f"CIVIX Price Alert - {product.title()}"
        
        self.send_alert_notifications(alert, subject, message)
        
        # Update alert statistics
        alert['triggered_count'] += 1
        alert['last_triggered'] = datetime.datetime.now().isoformat()
        
        # Add to history
        self.alert_history.append({
            'alert_id': alert['id'],
            'triggered_at': datetime.datetime.now().isoformat(),
            'message': message,
            'type': 'price'
        })

    def trigger_deadline_alert(self, alert: Dict, deadline: Dict) -> None:
        """Trigger a deadline alert by sending notifications."""
        deadline_type = alert['deadline_type']
        title = deadline['title']
        deadline_date = deadline['deadline']
        days_remaining = deadline['days_remaining']
        
        message = f"CIVIX Deadline Alert: {title} deadline is in {days_remaining} days ({deadline_date}). Don't forget to apply!"
        subject = f"CIVIX Deadline Reminder - {title}"
        
        self.send_alert_notifications(alert, subject, message)
        
        # Update alert statistics
        alert['triggered_count'] += 1
        alert['last_triggered'] = datetime.datetime.now().isoformat()
        
        # Add to history
        self.alert_history.append({
            'alert_id': alert['id'],
            'triggered_at': datetime.datetime.now().isoformat(),
            'message': message,
            'type': 'deadline'
        })

    def send_alert_notifications(self, alert: Dict, subject: str, message: str) -> None:
        """Send notifications via all configured methods."""
        methods = alert['methods']
        user_contact = alert['user_contact']
        
        results = []
        
        if 'email' in methods and 'email' in user_contact:
            result = self.send_email_alert(user_contact['email'], subject, message)
            results.append(('email', result))
        
        if 'sms' in methods and 'phone' in user_contact:
            result = self.send_sms_alert(user_contact['phone'], message)
            results.append(('sms', result))
        
        if 'portal' in methods:
            # Portal notifications would be stored in database for display
            print(f"PORTAL NOTIFICATION: {message}")
            results.append(('portal', {'success': True}))
        
        # Log results
        for method, result in results:
            if result['success']:
                print(f"✓ {method.upper()} notification sent successfully")
            else:
                print(f"✗ {method.upper()} notification failed: {result.get('error', 'Unknown error')}")

    def send_test_alert(self, user_contact: Dict, methods: List[str]) -> Dict:
        """Send a test alert to verify the system is working."""
        message = "CIVIX Test Alert: Your alert system is working correctly! This is a test message."
        subject = "CIVIX Test Alert"
        
        test_alert = {
            'user_contact': user_contact,
            'methods': methods
        }
        
        self.send_alert_notifications(test_alert, subject, message)
        
        return {
            'success': True,
            'message': 'Test alert sent successfully'
        }

    def get_alert_statistics(self) -> Dict:
        """Get alert system statistics."""
        total_alerts = len(self.alert_subscriptions)
        active_alerts = len([a for a in self.alert_subscriptions if a['status'] == 'active'])
        total_sent = len(self.alert_history)
        sent_today = len([h for h in self.alert_history 
                         if h['triggered_at'].startswith(datetime.date.today().isoformat())])
        
        return {
            'total_alerts': total_alerts,
            'active_alerts': active_alerts,
            'total_sent': total_sent,
            'sent_today': sent_today,
            'success_rate': 95  # Simulated success rate
        }

    def run_alert_check(self) -> Dict:
        """Run a complete alert check cycle."""
        price_alerts = self.check_price_alerts()
        deadline_alerts = self.check_deadline_alerts()
        
        total_triggered = len(price_alerts) + len(deadline_alerts)
        
        return {
            'price_alerts_triggered': len(price_alerts),
            'deadline_alerts_triggered': len(deadline_alerts),
            'total_triggered': total_triggered,
            'check_time': datetime.datetime.now().isoformat()
        }

def main():
    """Main function for testing the alert system."""
    alert_system = AlertSystem()
    
    # Test data
    test_user = {
        'email': 'user@example.com',
        'phone': '+1234567890'
    }
    
    # Create test alerts
    print("=== CIVIX Alert System Test ===")
    
    # Create price alert
    result1 = alert_system.create_price_alert(
        user_contact=test_user,
        product='citrus',
        threshold=30.00,
        direction='above',
        alert_methods=['email', 'sms']
    )
    print(f"Price alert: {result1['message']}")
    
    # Create deadline alert
    result2 = alert_system.create_deadline_alert(
        user_contact=test_user,
        deadline_type='scholarship',
        advance_days=7,
        alert_methods=['email']
    )
    print(f"Deadline alert: {result2['message']}")
    
    # Send test alert
    test_result = alert_system.send_test_alert(test_user, ['email', 'sms'])
    print(f"Test alert: {test_result['message']}")
    
    # Check alerts
    check_result = alert_system.run_alert_check()
    print(f"Alert check complete: {check_result['total_triggered']} alerts triggered")
    
    # Get statistics
    stats = alert_system.get_alert_statistics()
    print(f"Statistics: {stats['total_alerts']} total alerts, {stats['active_alerts']} active")

if __name__ == "__main__":
    main()