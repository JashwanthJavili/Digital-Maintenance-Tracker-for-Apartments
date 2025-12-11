import { DataTypes, Model, Optional } from 'sequelize';
import { Sequelize } from 'sequelize';
import { UserRole } from '../../types/models';

// User attributes interface
interface UserAttributes {
  id: number;
  name: string;
  role: UserRole;
  contact_info: string;
  created_at: Date;
}

// User creation attributes (optional id and created_at)
interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'created_at'> {}

// User model class
export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public name!: string;
  public role!: UserRole;
  public contact_info!: string;
  public created_at!: Date;

  // Timestamps
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize User model
export const initUserModel = (sequelize: Sequelize): typeof User => {
  User.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM('Resident', 'Technician', 'Admin'),
        allowNull: false,
        defaultValue: 'Resident',
      },
      contact_info: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'users',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false, // No updated_at column
      underscored: true,
    }
  );

  return User;
};

// User associations
export const associateUser = (models: any): void => {
  // User has many Requests as resident
  User.hasMany(models.Request, {
    foreignKey: 'resident_id',
    as: 'residentRequests',
  });

  // User has many Requests as technician
  User.hasMany(models.Request, {
    foreignKey: 'technician_id',
    as: 'technicianRequests',
  });
};

