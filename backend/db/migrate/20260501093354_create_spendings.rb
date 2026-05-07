class CreateSpendings < ActiveRecord::Migration[8.1]
  def change
    create_table :spendings do |t|
      t.string :title
      t.decimal :amount
      t.references :collection, null: false, foreign_key: true
      t.references :person, null: false, foreign_key: true
      t.text :note
      t.date :date

      t.timestamps
    end
  end
end
