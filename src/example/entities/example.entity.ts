import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * ExampleEntity — TypeORM 엔티티 작성 예제
 *
 * 테이블명은 @Entity('table_name') 으로 지정하거나,
 * 생략하면 클래스명을 snake_case 로 변환한 이름이 사용됩니다.
 */
@Entity('examples')
export class ExampleEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
