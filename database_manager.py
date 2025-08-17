
import pandas as pd
import os
import hashlib
from datetime import datetime

class ExcelUserDatabase:
    def __init__(self, excel_file='users_database.xlsx'):
        self.excel_file = excel_file
        self.sheet_name = 'Users'
        self.init_database()
    
    def init_database(self):
        """Initialize the Excel database if it doesn't exist"""
        if not os.path.exists(self.excel_file):
            # Create initial DataFrame with admin user
            admin_data = {
                'id': [1],
                'username': ['admin'],
                'password': [self.hash_password('admin123')],
                'email': ['admin@civix.gov'],
                'full_name': ['System Administrator'],
                'join_date': [datetime.now().strftime('%Y-%m-%d %H:%M:%S')],
                'user_type': ['admin'],
                'last_login': ['Never']
            }
            df = pd.DataFrame(admin_data)
            df.to_excel(self.excel_file, sheet_name=self.sheet_name, index=False)
    
    def hash_password(self, password):
        """Hash password using SHA-256"""
        return hashlib.sha256(password.encode()).hexdigest()
    
    def load_users(self):
        """Load users from Excel file"""
        try:
            df = pd.read_excel(self.excel_file, sheet_name=self.sheet_name)
            return df
        except Exception as e:
            print(f"Error loading users: {e}")
            return pd.DataFrame()
    
    def save_users(self, df):
        """Save users DataFrame to Excel file"""
        try:
            df.to_excel(self.excel_file, sheet_name=self.sheet_name, index=False)
            return True
        except Exception as e:
            print(f"Error saving users: {e}")
            return False
    
    def authenticate_user(self, username, password):
        """Authenticate user credentials"""
        df = self.load_users()
        if df.empty:
            return None
        
        hashed_password = self.hash_password(password)
        user_row = df[(df['username'] == username) & (df['password'] == hashed_password)]
        
        if not user_row.empty:
            # Update last login
            df.loc[df['username'] == username, 'last_login'] = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            self.save_users(df)
            return user_row.iloc[0].to_dict()
        return None
    
    def create_user(self, username, password, email, full_name):
        """Create a new user"""
        df = self.load_users()
        
        # Check if username already exists
        if not df.empty and username in df['username'].values:
            return {'success': False, 'message': 'Username already exists'}
        
        # Create new user
        new_id = 1 if df.empty else df['id'].max() + 1
        new_user = {
            'id': new_id,
            'username': username,
            'password': self.hash_password(password),
            'email': email,
            'full_name': full_name,
            'join_date': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'user_type': 'user',
            'last_login': 'Never'
        }
        
        # Add to DataFrame
        new_df = pd.concat([df, pd.DataFrame([new_user])], ignore_index=True)
        
        if self.save_users(new_df):
            return {'success': True, 'message': 'User created successfully'}
        else:
            return {'success': False, 'message': 'Error saving user'}
    
    def get_all_users(self):
        """Get all users (admin only)"""
        df = self.load_users()
        return df.to_dict('records') if not df.empty else []
    
    def is_admin(self, username):
        """Check if user is admin"""
        df = self.load_users()
        if df.empty:
            return False
        user_row = df[df['username'] == username]
        return not user_row.empty and user_row.iloc[0]['user_type'] == 'admin'
    
    def reset_user_password(self, username, new_password):
        """Reset user password (admin only)"""
        df = self.load_users()
        if df.empty:
            return {'success': False, 'message': 'No users found'}
        
        if username not in df['username'].values:
            return {'success': False, 'message': 'User not found'}
        
        # Update password
        df.loc[df['username'] == username, 'password'] = self.hash_password(new_password)
        
        if self.save_users(df):
            return {'success': True, 'message': f'Password reset for {username}. New password: {new_password}'}
        else:
            return {'success': False, 'message': 'Error saving password reset'}
