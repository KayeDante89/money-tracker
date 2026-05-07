class CreatePools < ActiveRecord::Migration[8.1]
  def change
    create_table :pools do |t|
      t.string :title
      t.string :period
      t.date :start_date

      t.timestamps
    end
  end
end
