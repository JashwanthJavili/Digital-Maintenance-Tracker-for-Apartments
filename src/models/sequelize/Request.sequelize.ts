import { DataTypes, Model, Optional } from 'sequelize';
import { Sequelize } from 'sequelize';
import { RequestStatus } from '../../types/models';

// Request attributes interface
interface RequestAttributes {
  id: number;
  resident_id: number;
  technician_id: number | null;
  category: string;
  description: string;
  media: string | null;
  status: RequestStatus;
  feedback_rating: number | null;
  created_at: Date;
}

// Request creation attributes (optional id and created_at)
interface RequestCreationAttributes
  extends Optional<RequestAttributes, 'id' | 'technician_id' | 'media' | 'status' | 'feedback_rating' | 'created_at'> {}

// Request model class
export class Request extends Model<RequestAttributes, RequestCreationAttributes>
  implements RequestAttributes {
  public id!: number;
  public resident_id!: number;
  public technician_id!: number | null;
  public category!: string;
  public description!: string;
  public media!: string | null;
  public status!: RequestStatus;
  public feedback_rating!: number | null;
  public created_at!: Date;

  // Timestamps
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Associations
  public Resident?: any;
  public Technician?: any;
}

// Initialize Request model
export const initRequestModel = (sequelize: Sequelize): typeof Request => {
  Request.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      resident_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      technician_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      category: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      media: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('New', 'Assigned', 'In-Progress', 'Resolved'),
        allowNull: false,
        defaultValue: 'New',
      },
      feedback_rating: {
        type: DataTypes.TINYINT.UNSIGNED,
        allowNull: true,
        validate: {
          min: 1,
          max: 5,
        },
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'requests',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false, // No updated_at column
      underscored: true,
    }
  );

  return Request;
};

// Request associations
export const associateRequest = (models: any): void => {
  // Request belongs to User (Resident)
  Request.belongsTo(models.User, {
    foreignKey: 'resident_id',
    as: 'Resident',
  });

  // Request belongs to User (Technician)
  Request.belongsTo(models.User, {
    foreignKey: 'technician_id',
    as: 'Technician',
  });
};

